import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export interface LeaderboardStudentItem {
  id: string;
  name: string;
  code: string;
  grade: string;
  group: "experimental" | "control";
  correctAnswersCount: number; // total correct questions across practice + tests
  practiceCorrectCount: number;
  testsCorrectCount: number;
  totalAttempts: number;
  accuracyPercentage: number;
  streakDays: number;
}

export async function GET() {
  try {
    // Rank students by total correct answers without exposing their specific Pre-test % or Post-test % to others
    const query = `
      SELECT 
        COALESCE(s.id, u.id) as id,
        u.name,
        COALESCE(s.code, u.code) as code,
        COALESCE(s.grade, u.grade, '11-А') as grade,
        LOWER(COALESCE(s."group", u."group", 'experimental')) as group,
        COALESCE(s."currentStreak", 0) as streak_days,
        COALESCE(qa.practice_correct, 0) as practice_correct,
        COALESCE(qa.practice_total, 0) as practice_total,
        COALESCE(ta.tests_correct, 0) as tests_correct,
        COALESCE(ta.tests_total, 0) as tests_total
      FROM "user" u
      LEFT JOIN "Student" s ON s."userId" = u.id OR s.id = u.id
      -- Aggregate correct attempts from practice
      LEFT JOIN LATERAL (
        SELECT 
          COUNT(*) FILTER (WHERE "isCorrect" = true) as practice_correct,
          COUNT(*) as practice_total
        FROM "QuizAttempt"
        WHERE "studentId" = COALESCE(s.id, u.id)
      ) qa ON true
      -- Aggregate correct answers from tests
      LEFT JOIN LATERAL (
        SELECT 
          COUNT(*) FILTER (WHERE ans."isCorrect" = true) as tests_correct,
          COUNT(*) as tests_total
        FROM "TestResult" tr
        JOIN "TestAnswer" ans ON ans."testResultId" = tr.id
        WHERE tr."studentId" = COALESCE(s.id, u.id)
      ) ta ON true
      WHERE (u.role = 'student' OR u.role IS NULL)
        AND LOWER(COALESCE(s."group", u."group", 'experimental')) = 'experimental'
      ORDER BY (COALESCE(qa.practice_correct, 0) + COALESCE(ta.tests_correct, 0)) DESC, s."createdAt" ASC;
    `;

    const res = await pool.query(query);

    const students: LeaderboardStudentItem[] = res.rows.map((row) => {
      const practiceCorrect = Number(row.practice_correct || 0);
      const testsCorrect = Number(row.tests_correct || 0);
      const totalCorrect = practiceCorrect + testsCorrect;

      const practiceTotal = Number(row.practice_total || 0);
      const testsTotal = Number(row.tests_total || 0);
      const totalAttempts = practiceTotal + testsTotal;

      const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

      return {
        id: row.id,
        name: row.name || "Учень",
        code: row.code || `SQ-${row.id.slice(0, 4)}`,
        grade: row.grade || "11-А",
        group: row.group === "experimental" ? "experimental" : "control",
        correctAnswersCount: totalCorrect,
        practiceCorrectCount: practiceCorrect,
        testsCorrectCount: testsCorrect,
        totalAttempts,
        accuracyPercentage: accuracy,
        streakDays: Number(row.streak_days || 0),
      };
    });

    return NextResponse.json({ ok: true, students });
  } catch (error: unknown) {
    console.error("Failed to fetch leaderboard students:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Database query failed" },
      { status: 500 }
    );
  }
}
