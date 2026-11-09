import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";
import { evaluateStudentBadges } from "@/lib/badgeService";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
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
      // Fallback: evaluate empty guest state
      const evaluated = evaluateStudentBadges({
        group: "experimental",
        hasPreTest: false,
        hasPostTest: false,
        practiceCount: 0,
        currentStreak: 0,
        bestStreak: 0,
      });
      return NextResponse.json({ ok: true, ...evaluated });
    }

    // Query Student info
    const studentRes = await pool.query(
      `SELECT 
        s.id, 
        s."group", 
        s."currentStreak", 
        s."bestStreak",
        COALESCE(p_cnt.cnt, 0) as practice_count,
        tr_pre.score as pre_score,
        tr_pre."maxScore" as pre_max_score,
        tr_post.score as post_score,
        tr_post."maxScore" as post_max_score
      FROM "Student" s
      LEFT JOIN LATERAL (
        SELECT COUNT(DISTINCT "questionId") as cnt
        FROM "QuizAttempt"
        WHERE "studentId" = s.id
      ) p_cnt ON true
      LEFT JOIN LATERAL (
        SELECT score, "maxScore"
        FROM "TestResult"
        WHERE "studentId" = s.id AND type = 'PRE_TEST'
        ORDER BY "completedAt" DESC
        LIMIT 1
      ) tr_pre ON true
      LEFT JOIN LATERAL (
        SELECT score, "maxScore"
        FROM "TestResult"
        WHERE "studentId" = s.id AND type = 'POST_TEST'
        ORDER BY "completedAt" DESC
        LIMIT 1
      ) tr_post ON true
      WHERE s."userId" = $1 OR s.id = $1
      LIMIT 1;`,
      [studentId]
    );

    if (studentRes.rows.length === 0) {
      const evaluated = evaluateStudentBadges({
        group: "experimental",
        hasPreTest: false,
        hasPostTest: false,
        practiceCount: 0,
        currentStreak: 0,
        bestStreak: 0,
      });
      return NextResponse.json({ ok: true, ...evaluated });
    }

    const row = studentRes.rows[0];
    const preScorePercent =
      row.pre_score !== null && row.pre_max_score > 0
        ? Math.round((Number(row.pre_score) / Number(row.pre_max_score)) * 100)
        : null;
    const postScorePercent =
      row.post_score !== null && row.post_max_score > 0
        ? Math.round((Number(row.post_score) / Number(row.post_max_score)) * 100)
        : null;

    const evaluated = evaluateStudentBadges({
      group: row.group || "EXPERIMENTAL",
      hasPreTest: row.pre_score !== null,
      preTestScore: preScorePercent,
      hasPostTest: row.post_score !== null,
      postTestScore: postScorePercent,
      practiceCount: Number(row.practice_count || 0),
      currentStreak: Number(row.currentStreak || 0),
      bestStreak: Number(row.bestStreak || 0),
    });

    return NextResponse.json({ ok: true, ...evaluated });
  } catch (err: unknown) {
    console.error("Error in GET /api/badges:", err);
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Internal error" },
      { status: 500 }
    );
  }
}
