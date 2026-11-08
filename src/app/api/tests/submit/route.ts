import { NextResponse } from "next/server";
import { headers } from "next/headers";
import crypto from "node:crypto";
import { Pool } from "pg";
import { auth } from "@/lib/auth";
import { evaluateUniversalAnswer, calculateXpForAnswer } from "@/lib/quizEvaluator";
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
      type = "PRE_TEST",
      durationMs = 0,
      answers = [],
      studentId: fallbackStudentId,
    } = body;

    // 1. Identify user / student
    let userId: string | null = null;
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user) {
        userId = session.user.id;
      }
    } catch {
      // ignore
    }

    if (!userId) {
      userId = fallbackStudentId;
    }

    if (!userId) {
      return NextResponse.json(
        { ok: false, error: "Будь ласка, увійдіть у систему для збереження результатів" },
        { status: 401 }
      );
    }

    // Resolve Student row
    const sQuery = `
      SELECT s.id, s."group", s."totalPoints"
      FROM "Student" s
      WHERE s.id = $1 OR s."userId" = $1
      LIMIT 1;
    `;
    let sRes = await pool.query(sQuery, [userId]);

    let actualStudentId: string;
    let studentGroup = "EXPERIMENTAL";

    if (sRes.rows.length === 0) {
      // Auto-create Student if missing
      actualStudentId = userId;
      const autoCode = `SQ-${Math.floor(100 + Math.random() * 900)}`;
      await pool.query(
        `INSERT INTO "Student" (id, "userId", code, grade, "group", "totalPoints", level, "createdAt")
         VALUES ($1, $1, $2, '11-А', 'EXPERIMENTAL', 0, 1, NOW())
         ON CONFLICT (id) DO NOTHING;`,
        [userId, autoCode]
      );
    } else {
      actualStudentId = sRes.rows[0].id;
      studentGroup = (sRes.rows[0].group || "EXPERIMENTAL").toUpperCase();
    }

    // 2. Fetch all questions being answered
    const questionIds = answers.map((a: any) => a.questionId).filter(Boolean);
    if (questionIds.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Немає наданих відповідей для оцінювання" },
        { status: 400 }
      );
    }

    const qQuery = `
      SELECT id, type, "correctAnswers", points, difficulty
      FROM "Question"
      WHERE id = ANY($1);
    `;
    const qRes = await pool.query(qQuery, [questionIds]);
    const qMap = new Map<string, any>();
    for (const row of qRes.rows) {
      qMap.set(row.id, row);
    }

    // Fetch options for these questions to map keys/IDs
    const optQuery = `
      SELECT id, "questionId", key, label, "isCorrect"
      FROM "Option"
      WHERE "questionId" = ANY($1);
    `;
    const optRes = await pool.query(optQuery, [questionIds]);
    const optMapByQ = new Map<string, any[]>();
    for (const opt of optRes.rows) {
      if (!optMapByQ.has(opt.questionId)) {
        optMapByQ.set(opt.questionId, []);
      }
      optMapByQ.get(opt.questionId)!.push(opt);
    }

    // 3. Evaluate each answer
    let totalScore = 0;
    let maxScore = 0;
    const evaluatedAnswers: Array<{
      questionId: string;
      selectedOptionId: string | null;
      answerJson: any;
      isCorrect: boolean;
      pointsAwarded: number;
    }> = [];

    for (const ans of answers) {
      const q = qMap.get(ans.questionId);
      if (!q) continue;

      const qMaxPoints = q.points || 1;
      maxScore += qMaxPoints;

      const opts = optMapByQ.get(ans.questionId) || [];

      // Determine student input format
      let studentInput: any = ans.answer;
      let matchedOptionId: string | null = ans.selectedOptionId || null;

      if (!studentInput && ans.selectedOptionKey) {
        studentInput = { optionId: ans.selectedOptionKey };
        const foundOpt = opts.find((o) => o.key === ans.selectedOptionKey || o.label === ans.selectedOptionKey);
        if (foundOpt) matchedOptionId = foundOpt.id;
      } else if (!studentInput && typeof ans.selectedOptionIndex === "number") {
        const foundOpt = opts[ans.selectedOptionIndex];
        if (foundOpt) {
          matchedOptionId = foundOpt.id;
          studentInput = { optionId: foundOpt.key || foundOpt.label };
        }
      }

      const evalRes = evaluateUniversalAnswer(q, studentInput);
      const pointsAwarded = Math.min(evalRes.pointsEarned, qMaxPoints);
      totalScore += pointsAwarded;

      evaluatedAnswers.push({
        questionId: q.id,
        selectedOptionId: matchedOptionId,
        answerJson: studentInput || null,
        isCorrect: evalRes.isCorrect,
        pointsAwarded,
      });
    }

    // 4. Save TestResult to DB
    const testResultId = generateCuid();
    const testType = type === "POST_TEST" ? "POST_TEST" : "PRE_TEST";

    await pool.query(
      `INSERT INTO "TestResult" (
        id, "studentId", type, score, "maxScore", "durationMs", "completedAt"
      ) VALUES ($1, $2, $3, $4, $5, $6, NOW());`,
      [testResultId, actualStudentId, testType, totalScore, maxScore, Math.max(durationMs, 1000)]
    );

    // 5. Save TestAnswer rows
    for (const ea of evaluatedAnswers) {
      await pool.query(
        `INSERT INTO "TestAnswer" (
          id, "testResultId", "questionId", "selectedOptionId", answer, "isCorrect", "pointsAwarded"
        ) VALUES ($1, $2, $3, $4, $5, $6, $7);`,
        [
          generateCuid(),
          testResultId,
          ea.questionId,
          ea.selectedOptionId,
          ea.answerJson ? JSON.stringify(ea.answerJson) : null,
          ea.isCorrect,
          ea.pointsAwarded,
        ]
      );
    }

    // 6. If experimental group, reward XP according to question difficulty
    let xpAwarded = 0;
    if (studentGroup === "EXPERIMENTAL") {
      for (const ea of evaluatedAnswers) {
        if (ea.pointsAwarded > 0) {
          const q = qMap.get(ea.questionId);
          xpAwarded += calculateXpForAnswer(ea.pointsAwarded, q?.difficulty);
        }
      }

      if (xpAwarded > 0) {
        await pool.query(
          `UPDATE "Student" SET "totalPoints" = "totalPoints" + $1 WHERE id = $2;`,
          [xpAwarded, actualStudentId]
        );
      }
    }

    // 7. Update daily streak progress (+1 streak upon reaching 5 questions/day)
    let streakResult = null;
    if (actualStudentId) {
      streakResult = await recordQuestionAnswerStreak(pool, actualStudentId, answers.length || 1);
    }

    const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

    return NextResponse.json({
      ok: true,
      testResultId,
      type: testType,
      score: totalScore,
      maxScore,
      percentage,
      xpAwarded,
      streak: streakResult,
      isPreTest: testType === "PRE_TEST",
    });
  } catch (error) {
    console.error("Error in POST /api/tests/submit:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to record test result" },
      { status: 500 }
    );
  }
}
