import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let studentId: string | null = null;
    let studentGroup = "CONTROL";

    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user?.id) {
        const studentRes = await pool.query(
          `SELECT id, "group" FROM "Student" WHERE "userId" = $1 LIMIT 1;`,
          [session.user.id]
        );
        if (studentRes.rows.length > 0) {
          studentId = studentRes.rows[0].id;
          studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
        }
      }
    } catch {
    }

    if (!studentId) {
      try {
        const body = await request.json();
        const sParam = body.studentId || body.userId;
        const cParam = body.studentCode || body.code;
        if (sParam || cParam) {
          const studentRes = await pool.query(
            `SELECT id, "group" FROM "Student" WHERE id = $1 OR "userId" = $1 OR code = $2 LIMIT 1;`,
            [sParam || "", cParam || ""]
          );
          if (studentRes.rows.length > 0) {
            studentId = studentRes.rows[0].id;
            studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
          }
        }
      } catch {
      }
    }

    if (!studentId) {
      try {
        const reqHeaders = await headers();
        const cookieHeader = reqHeaders.get("cookie") || "";
        const match = cookieHeader.match(/gamelearning_user=([^;]+)/);
        if (match) {
          const parsed = JSON.parse(decodeURIComponent(match[1]));
          if (parsed?.id || parsed?.code) {
            const studentRes = await pool.query(
              `SELECT id, "group" FROM "Student" WHERE id = $1 OR "userId" = $1 OR code = $2 LIMIT 1;`,
              [parsed.id || "", parsed.code || ""]
            );
            if (studentRes.rows.length > 0) {
              studentId = studentRes.rows[0].id;
              studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
            }
          }
        }
      } catch {}
    }

    if (!studentId) {
      return NextResponse.json(
        { ok: false, error: "Користувача не ідентифіковано" },
        { status: 401 }
      );
    }

    await pool.query(
      `UPDATE "Student" SET "conspectusRead" = true WHERE id = $1;`,
      [studentId]
    );

    const practiceRes = await pool.query(
      `SELECT COUNT(DISTINCT "questionId") as count FROM "QuizAttempt" WHERE "studentId" = $1;`,
      [studentId]
    );
    const practiceCount = Number(practiceRes.rows[0]?.count || 0);

    const stRes = await pool.query(
      `SELECT "isPostTestUnlocked" FROM "Student" WHERE id = $1;`,
      [studentId]
    );
    const manualUnlock = Boolean(stRes.rows[0]?.isPostTestUnlocked);

    const isExperimental = studentGroup === "EXPERIMENTAL";
    const practiceRequired = isExperimental ? 20 : 0;

    const isPostTestUnlocked = manualUnlock || (
      isExperimental
        ? practiceCount >= practiceRequired
        : true
    );

    return NextResponse.json({
      ok: true,
      conspectusRead: true,
      practiceCount,
      practiceRequired,
      isPostTestUnlocked,
      isExperimental,
    });
  } catch (error) {
    console.error("Error in POST /api/student/conspectus-read:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
