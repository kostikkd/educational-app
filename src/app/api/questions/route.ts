import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const mode = url.searchParams.get("mode") || "pre_test"; // "pre_test" | "post_test" | "practice"

    // 1. Standardized 10-question evaluation tests (Pre-test: 1..10, Post-test: 11..20)
    if (mode === "pre_test" || mode === "post_test") {
      const minId = mode === "pre_test" ? 1 : 11;
      const maxId = mode === "pre_test" ? 10 : 20;

      const qQuery = `
        SELECT 
          q.id,
          q."externalId",
          q."sourceId",
          q.type,
          q.text as question,
          q.instruction,
          q."stimulusType",
          q."stimulusText",
          q."mediaUrl",
          q.points
        FROM "Question" q
        WHERE q."sourceId" >= $1 AND q."sourceId" <= $2
        ORDER BY q."sourceId" ASC;
      `;

      const qRes = await pool.query(qQuery, [minId, maxId]);
      const questionIds = qRes.rows.map((r) => r.id);

      // Fetch options for these 10 questions
      const optQuery = `
        SELECT 
          id,
          "questionId",
          key,
          label,
          text,
          "order"
        FROM "Option"
        WHERE "questionId" = ANY($1)
        ORDER BY "questionId", "order" ASC;
      `;

      const optRes = await pool.query(optQuery, [questionIds]);

      // Group options by questionId
      const optionsByQ = new Map<string, Array<{ id: string; key: string; label: string; text: string }>>();
      for (const opt of optRes.rows) {
        if (!optionsByQ.has(opt.questionId)) {
          optionsByQ.set(opt.questionId, []);
        }
        optionsByQ.get(opt.questionId)!.push({
          id: opt.id,
          key: opt.key || opt.label || "A",
          label: opt.label || opt.key || "А",
          text: opt.text,
        });
      }

      const questions = qRes.rows.map((q, idx) => {
        const opts = optionsByQ.get(q.id) || [];
        return {
          id: q.id,
          index: idx + 1,
          externalId: q.externalId,
          sourceId: q.sourceId,
          question: q.question,
          instruction: q.instruction,
          stimulusType: q.stimulusType,
          stimulusText: q.stimulusText,
          mediaUrl: q.mediaUrl,
          points: q.points || 1,
          options: opts.map((o) => o.text),
          optionsMeta: opts,
        };
      });

      return NextResponse.json({
        ok: true,
        mode,
        total: questions.length,
        questions,
      });
    }

    // 2. Practice mode: requires pre-test passed and EXPERIMENTAL group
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
      userId = url.searchParams.get("userId") || url.searchParams.get("studentId");
    }

    if (!userId) {
      return NextResponse.json(
        { ok: false, error: "Будь ласка, увійдіть в акаунт для доступу до тестів", code: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    // Verify student eligibility
    const studentQuery = `
      SELECT s.id, s."group"
      FROM "Student" s
      WHERE s."userId" = $1 OR s.id = $1
      LIMIT 1;
    `;
    const sRes = await pool.query(studentQuery, [userId]);
    if (sRes.rows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Учня не знайдено", code: "STUDENT_NOT_FOUND" },
        { status: 404 }
      );
    }

    const student = sRes.rows[0];
    const isExperimental = (student.group || "").toUpperCase() === "EXPERIMENTAL";

    // Check pre-test completion
    const testQuery = `
      SELECT id FROM "TestResult"
      WHERE "studentId" = $1 AND type = 'PRE_TEST'
      LIMIT 1;
    `;
    const testRes = await pool.query(testQuery, [student.id]);
    const hasPreTest = testRes.rows.length > 0;

    if (!hasPreTest) {
      return NextResponse.json(
        {
          ok: false,
          error: "Доступ до бази тестів відкриється тільки після проходження вхідного тесту (pre-test).",
          code: "PRE_TEST_REQUIRED",
        },
        { status: 403 }
      );
    }

    if (!isExperimental) {
      return NextResponse.json(
        {
          ok: false,
          error: "Ви зараховані до контрольної групи. Навчання здійснюється за конспектом без гейміфікованої практики.",
          code: "CONTROL_GROUP_RESTRICTED",
        },
        { status: 403 }
      );
    }

    // Fetch questions for practice (all 60)
    const allQuestionsQuery = `
      SELECT 
        q.id,
        q."externalId",
        q."sourceId",
        q.type,
        q.text as question,
        q.instruction,
        q."stimulusType",
        q."stimulusText",
        q."stimulusInstruction",
        q."mediaUrl",
        q."mediaType",
        q."correctAnswers",
        q.explanation,
        q.difficulty,
        q.points,
        q."order"
      FROM "Question" q
      ORDER BY q."order" ASC;
    `;

    const allQRes = await pool.query(allQuestionsQuery);
    const qIds = allQRes.rows.map((r) => r.id);

    const allOptsQuery = `
      SELECT 
        id,
        "questionId",
        key,
        label,
        text,
        "isCorrect",
        "subGroup",
        "matchKey",
        "mediaUrl",
        "order"
      FROM "Option"
      WHERE "questionId" = ANY($1)
      ORDER BY "questionId", "order" ASC;
    `;
    const allOptsRes = await pool.query(allOptsQuery, [qIds]);

    const optsMap = new Map<string, any[]>();
    for (const opt of allOptsRes.rows) {
      if (!optsMap.has(opt.questionId)) {
        optsMap.set(opt.questionId, []);
      }
      optsMap.get(opt.questionId)!.push(opt);
    }

    // Fetch QuestionMedia
    const mediaQuery = `
      SELECT id, "questionId", url, type, alt, role, attribution, "order"
      FROM "QuestionMedia"
      WHERE "questionId" = ANY($1)
      ORDER BY "questionId", "order" ASC;
    `;
    const mediaRes = await pool.query(mediaQuery, [qIds]);
    const mediaMap = new Map<string, any[]>();
    for (const m of mediaRes.rows) {
      if (!mediaMap.has(m.questionId)) {
        mediaMap.set(m.questionId, []);
      }
      mediaMap.get(m.questionId)!.push(m);
    }

    const practiceQuestions = allQRes.rows.map((q) => {
      return {
        ...q,
        options: optsMap.get(q.id) || [],
        media: mediaMap.get(q.id) || [],
      };
    });

    return NextResponse.json({
      ok: true,
      mode: "practice",
      total: practiceQuestions.length,
      questions: practiceQuestions,
    });
  } catch (error) {
    console.error("Error in GET /api/questions:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
