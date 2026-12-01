import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";
import { recordDailyVisit } from "@/lib/streakService";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    let userId: string | null = null;
    let userEmail: string | null = null;

    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user) {
        userId = session.user.id;
        userEmail = session.user.email;
      }
    } catch {
    }

    const url = new URL(request.url);
    if (!userId) {
      userId = url.searchParams.get("userId") || url.searchParams.get("studentId");
    }
    let studentCode = url.searchParams.get("code") || url.searchParams.get("studentCode");

    if (!userId || !studentCode) {
      try {
        const reqHeaders = await headers();
        const cookieHeader = reqHeaders.get("cookie") || "";
        const match = cookieHeader.match(/gamelearning_user=([^;]+)/);
        if (match) {
          const parsed = JSON.parse(decodeURIComponent(match[1]));
          if (!userId && parsed?.id) userId = parsed.id;
          if (!studentCode && parsed?.code) studentCode = parsed.code;
        }
      } catch {}
    }

    if (!userId && !userEmail && !studentCode) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized: Please log in" },
        { status: 401 }
      );
    }

    const studentQuery = `
      SELECT 
        s.id,
        s."userId",
        s.code,
        s.grade,
        s."group",
        s."totalPoints",
        s.level,
        s."conspectusRead",
        s."isPostTestUnlocked",
        u.name,
        u.email,
        u.role
      FROM "Student" s
      LEFT JOIN "user" u ON u.id = s."userId" OR u.id = s.id
      WHERE s.id = $1 OR s."userId" = $1 OR u.email = $2 OR s.code = $3
      LIMIT 1;
    `;

    const studentRes = await pool.query(studentQuery, [userId || "", userEmail || "", studentCode || ""]);

    if (studentRes.rows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Student not found" },
        { status: 404 }
      );
    }

    const s = studentRes.rows[0];
    const studentId = s.id || userId;

    if (!s.id && userId) {
      const autoCode = `SQ-${Math.floor(100 + Math.random() * 900)}`;
      await pool.query(
        `INSERT INTO "Student" (id, "userId", code, grade, "group", "totalPoints", level, "createdAt")
         VALUES ($1, $1, $2, $3, $4, 0, 1, NOW())
         ON CONFLICT DO NOTHING;`,
        [userId, autoCode, s.grade || "11-А", (s.group || "EXPERIMENTAL").toUpperCase()]
      );
    }

    const streakData = await recordDailyVisit(pool, studentId);

    const testQuery = `
      SELECT id, type, score, "maxScore", "durationMs", "completedAt"
      FROM "TestResult"
      WHERE "studentId" = $1
      ORDER BY "completedAt" DESC;
    `;

    const testRes = await pool.query(testQuery, [studentId]);
    const preTest = testRes.rows.find((r) => r.type === "PRE_TEST") || null;
    const postTest = testRes.rows.find((r) => r.type === "POST_TEST") || null;

    let preTestPercentage: number | null = null;
    if (preTest && preTest.maxScore > 0) {
      preTestPercentage = Math.round((preTest.score / preTest.maxScore) * 100);
    }

    let postTestPercentage: number | null = null;
    if (postTest && postTest.maxScore > 0) {
      postTestPercentage = Math.round((postTest.score / postTest.maxScore) * 100);
    }

    const delta =
      preTestPercentage !== null && postTestPercentage !== null
        ? postTestPercentage - preTestPercentage
        : null;

    let hasSurveySubmitted = false;
    try {
      const surveyCheck = await pool.query(
        `SELECT id FROM "SurveyFeedback" WHERE "studentId" = $1 LIMIT 1;`,
        [studentId]
      );
      hasSurveySubmitted = surveyCheck.rows.length > 0;
    } catch {
    }

    const practiceCountRes = await pool.query(
      `SELECT COUNT(DISTINCT "questionId") as count FROM "QuizAttempt" WHERE "studentId" = $1;`,
      [studentId]
    );
    const practiceCount = Number(practiceCountRes.rows[0]?.count || 0);

    const normalizedGroup = (s.group || "EXPERIMENTAL").toUpperCase();
    const isExperimental = normalizedGroup === "EXPERIMENTAL";
    const conspectusRead = Boolean(s.conspectusRead);
    const manualUnlock = Boolean(s.isPostTestUnlocked);
    const practiceRequired = isExperimental ? 20 : 0;

    const isPostTestUnlocked =
      manualUnlock ||
      (isExperimental
        ? conspectusRead && practiceCount >= practiceRequired
        : conspectusRead);

    return NextResponse.json({
      ok: true,
      student: {
        id: studentId,
        userId: s.userId || userId,
        name: s.name || "Учень",
        email: s.email,
        code: s.code || `SQ-${String(studentId).slice(0, 4)}`,
        grade: s.grade || "11-А",
        group: isExperimental ? "experimental" : "control",
        rawGroup: normalizedGroup,
        role: s.role || "student",
        totalPoints: isExperimental ? s.totalPoints || 0 : 0,
        level: s.level || 1,
        currentStreak: isExperimental ? streakData.currentStreak : 0,
        bestStreak: isExperimental ? streakData.bestStreak : 0,
        totalActiveDays: streakData.totalActiveDays,
        todayQuestionsCount: isExperimental ? streakData.todayQuestionsCount : 0,
        streakGoal: isExperimental ? streakData.streakGoal : 0,
        streakCompletedToday: isExperimental ? streakData.streakCompletedToday : false,
        isNewDayVisit: streakData.isNewDayVisit,
        streakReset: isExperimental ? streakData.streakReset : false,
        hasPreTest: Boolean(preTest),
        preTestScore: preTestPercentage,
        preTestRawScore: preTest ? preTest.score : null,
        preTestMaxScore: preTest ? preTest.maxScore : null,
        preTestCompletedAt: preTest ? preTest.completedAt : null,
        conspectusRead,
        practiceCount,
        practiceRequired,
        isPostTestUnlocked,
        hasPostTest: Boolean(postTest),
        postTestScore: postTestPercentage,
        postTestRawScore: postTest ? postTest.score : null,
        postTestMaxScore: postTest ? postTest.maxScore : null,
        postTestCompletedAt: postTest ? postTest.completedAt : null,
        delta,
        hasSurveySubmitted,
      },
    });
  } catch (error) {
    console.error("Error in GET /api/student/status:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
