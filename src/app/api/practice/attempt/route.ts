import { NextResponse } from "next/server";
import { headers } from "next/headers";
import crypto from "node:crypto";
import { Pool } from "pg";
import { auth } from "@/lib/auth";
import { calculateXpForAnswer, getDifficultyXpRate } from "@/lib/quizEvaluator";
import { recordQuestionAnswerStreak } from "@/lib/streakService";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

function generateCuid() {
  return "c" + crypto.randomBytes(12).toString("hex");
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      questionId,
      pointsEarned = 0,
      isCorrect = false,
      answer = null,
      timeSpentMs = 0,
      studentId: fallbackStudentId,
      studentCode: fallbackStudentCode,
    } = body;

    if (!questionId) {
      return NextResponse.json(
        { ok: false, error: "questionId є обов'язковим" },
        { status: 400 }
      );
    }

    const reqHeaders = await headers();
    let session = null;
    try {
      session = await auth.api.getSession({
        headers: reqHeaders,
      });
    } catch {}

    let actualStudentId: string | null = null;
    let studentGroup = "CONTROL";

    if (session?.user?.id) {
      const studentRes = await pool.query(
        `SELECT id, "group", "totalPoints" FROM "Student" WHERE "userId" = $1 OR id = $1 LIMIT 1;`,
        [session.user.id]
      );
      if (studentRes.rows.length > 0) {
        actualStudentId = studentRes.rows[0].id;
        studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
      }
    }

    if (!actualStudentId && (fallbackStudentId || fallbackStudentCode)) {
      const studentRes = await pool.query(
        `SELECT id, "group", "totalPoints" FROM "Student" WHERE id = $1 OR "userId" = $1 OR code = $2 LIMIT 1;`,
        [fallbackStudentId || "", fallbackStudentCode || ""]
      );
      if (studentRes.rows.length > 0) {
        actualStudentId = studentRes.rows[0].id;
        studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
      }
    }

    if (!actualStudentId) {
      try {
        const cookieHeader = reqHeaders.get("cookie") || "";
        const match = cookieHeader.match(/gamelearning_user=([^;]+)/);
        if (match) {
          const parsed = JSON.parse(decodeURIComponent(match[1]));
          if (parsed?.id || parsed?.code) {
            const studentRes = await pool.query(
              `SELECT id, "group", "totalPoints" FROM "Student" WHERE id = $1 OR "userId" = $1 OR code = $2 LIMIT 1;`,
              [parsed.id || "", parsed.code || ""]
            );
            if (studentRes.rows.length > 0) {
              actualStudentId = studentRes.rows[0].id;
              studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
            }
          }
        }
      } catch {}
    }

    const qRes = await pool.query(
      `SELECT id, difficulty, points FROM "Question" WHERE id = $1 LIMIT 1;`,
      [questionId]
    );

    const question = qRes.rows[0] || null;
    const difficulty = question?.difficulty || "EASY";
    const xpRate = getDifficultyXpRate(difficulty);

    let xpAwarded = 0;
    let newTotalPoints = 0;

    if (actualStudentId && studentGroup === "EXPERIMENTAL" && pointsEarned > 0) {
      xpAwarded = calculateXpForAnswer(pointsEarned, difficulty);

      const updateRes = await pool.query(
        `UPDATE "Student" SET "totalPoints" = "totalPoints" + $1 WHERE id = $2 RETURNING "totalPoints";`,
        [xpAwarded, actualStudentId]
      );
      if (updateRes.rows.length > 0) {
        newTotalPoints = updateRes.rows[0].totalPoints;
      }
    }

    if (actualStudentId) {
      const attemptId = generateCuid();
      await pool.query(
        `INSERT INTO "QuizAttempt" (
          id, "studentId", "questionId", answer, "isCorrect", "timeSpentMs", "pointsEarned", "createdAt"
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, NOW());`,
        [
          attemptId,
          actualStudentId,
          questionId,
          answer ? JSON.stringify(answer) : null,
          Boolean(isCorrect),
          Math.max(timeSpentMs, 500),
          xpAwarded,
        ]
      );
    }

    let streakResult = null;
    if (actualStudentId && studentGroup === "EXPERIMENTAL") {
      streakResult = await recordQuestionAnswerStreak(pool, actualStudentId, 1);
    }

    return NextResponse.json({
      ok: true,
      difficulty,
      xpRate: studentGroup === "EXPERIMENTAL" ? xpRate : 0,
      xpAwarded,
      newTotalPoints,
      streak: streakResult,
    });
  } catch (error) {
    console.error("Error in POST /api/practice/attempt:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to record practice attempt" },
      { status: 500 }
    );
  }
}
