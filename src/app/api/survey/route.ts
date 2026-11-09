import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";
import crypto from "crypto";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

let tableEnsured = false;
async function ensureSurveyTable() {
  if (tableEnsured) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "SurveyFeedback" (
        id TEXT PRIMARY KEY,
        "studentId" TEXT NOT NULL,
        "satisfaction" INTEGER NOT NULL,
        "materialMastery" INTEGER NOT NULL,
        "engagement" INTEGER NOT NULL,
        "recommend" INTEGER NOT NULL,
        "likedMost" TEXT,
        "difficultyFeedback" TEXT,
        "suggestions" TEXT,
        "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS "idx_survey_feedback_student" ON "SurveyFeedback"("studentId");
    `);
    tableEnsured = true;
  } catch (err) {
    console.error("Could not ensure SurveyFeedback table:", err);
  }
}

export async function POST(request: Request) {
  try {
    await ensureSurveyTable();

    let studentId: string | null = null;
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user?.id) {
        const studentRes = await pool.query(
          `SELECT id FROM "Student" WHERE "userId" = $1 OR id = $1 LIMIT 1;`,
          [session.user.id]
        );
        if (studentRes.rows.length > 0) {
          studentId = studentRes.rows[0].id;
        } else {
          studentId = session.user.id;
        }
      }
    } catch {
      // ignore
    }

    const body = await request.json();
    if (!studentId && body.studentId) {
      studentId = body.studentId;
    }

    if (!studentId) {
      return NextResponse.json(
        { ok: false, error: "Необхідно увійти в систему для подання опитування" },
        { status: 401 }
      );
    }

    const {
      satisfaction = 5,
      materialMastery = 5,
      engagement = 5,
      recommend = 5,
      likedMost = "",
      difficultyFeedback = "",
      suggestions = "",
    } = body;

    const id = "sf_" + crypto.randomBytes(12).toString("hex");

    await pool.query(
      `INSERT INTO "SurveyFeedback" 
        (id, "studentId", "satisfaction", "materialMastery", "engagement", "recommend", "likedMost", "difficultyFeedback", "suggestions", "createdAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW());`,
      [
        id,
        studentId,
        Number(satisfaction),
        Number(materialMastery),
        Number(engagement),
        Number(recommend),
        String(likedMost || ""),
        String(difficultyFeedback || ""),
        String(suggestions || ""),
      ]
    );

    return NextResponse.json({
      ok: true,
      message: "Дякуємо! Ваші відповіді збережено для наукового дослідження.",
    });
  } catch (err: unknown) {
    console.error("Error submitting survey feedback:", err);
    return NextResponse.json(
      { ok: false, error: "Не вдалося зберегти відгук" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    await ensureSurveyTable();

    let studentId: string | null = null;
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user?.id) {
        studentId = session.user.id;
      }
    } catch {
      // ignore
    }

    if (!studentId) {
      const url = new URL(request.url);
      studentId = url.searchParams.get("studentId");
    }

    if (!studentId) {
      return NextResponse.json({ ok: false, submitted: false }, { status: 401 });
    }

    const res = await pool.query(
      `SELECT id, "satisfaction", "materialMastery", "engagement", "recommend", "likedMost", "difficultyFeedback", "suggestions", "createdAt"
       FROM "SurveyFeedback"
       WHERE "studentId" = $1 OR "studentId" IN (SELECT id FROM "Student" WHERE "userId" = $1)
       ORDER BY "createdAt" DESC
       LIMIT 1;`,
      [studentId]
    );

    return NextResponse.json({
      ok: true,
      submitted: res.rows.length > 0,
      feedback: res.rows[0] || null,
    });
  } catch (err: unknown) {
    console.error("Error checking survey status:", err);
    return NextResponse.json({ ok: false, submitted: false });
  }
}
