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

    // 1. Try Better Auth session
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user) {
        userId = session.user.id;
        userEmail = session.user.email;
      }
    } catch {
      // ignore auth session error
    }

    // 2. Fallback to query param or header if testing/cookie
    if (!userId) {
      const url = new URL(request.url);
      userId = url.searchParams.get("userId") || url.searchParams.get("studentId");
    }

    if (!userId && !userEmail) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized: Please log in" },
        { status: 401 }
      );
    }

    // Query Student and user
    const studentQuery = `
      SELECT 
        s.id,
        s."userId",
        s.code,
        s.grade,
        s."group",
        s."totalPoints",
        s.level,
        u.name,
        u.email,
        u.role
      FROM "user" u
      LEFT JOIN "Student" s ON s."userId" = u.id OR s.id = u.id
      WHERE u.id = $1 OR u.email = $2 OR s.id = $1
      LIMIT 1;
    `;

    const studentRes = await pool.query(studentQuery, [userId || "", userEmail || ""]);

    if (studentRes.rows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Student not found" },
        { status: 404 }
      );
    }

    const s = studentRes.rows[0];
    const studentId = s.id || userId;

    // Ensure Student record exists in case it was only in user table
    if (!s.id && userId) {
      const autoCode = `SQ-${Math.floor(100 + Math.random() * 900)}`;
      await pool.query(
        `INSERT INTO "Student" (id, "userId", code, grade, "group", "totalPoints", level, "createdAt")
         VALUES ($1, $1, $2, $3, $4, 0, 1, NOW())
         ON CONFLICT DO NOTHING;`,
        [userId, autoCode, s.grade || "11-А", (s.group || "EXPERIMENTAL").toUpperCase()]
      );
    }

    // Record daily visit and check streak status
    const streakData = await recordDailyVisit(pool, studentId);

    // Check pre-test completion in TestResult
    const testQuery = `
      SELECT id, score, "maxScore", "durationMs", "completedAt"
      FROM "TestResult"
      WHERE "studentId" = $1 AND type = 'PRE_TEST'
      ORDER BY "completedAt" DESC
      LIMIT 1;
    `;

    const testRes = await pool.query(testQuery, [studentId]);
    const hasPreTest = testRes.rows.length > 0;
    const preTest = testRes.rows[0] || null;

    let preTestPercentage: number | null = null;
    if (preTest && preTest.maxScore > 0) {
      preTestPercentage = Math.round((preTest.score / preTest.maxScore) * 100);
    }

    const normalizedGroup = (s.group || "EXPERIMENTAL").toUpperCase();

    return NextResponse.json({
      ok: true,
      student: {
        id: studentId,
        userId: s.userId || userId,
        name: s.name || "Учень",
        email: s.email,
        code: s.code || `SQ-${String(studentId).slice(0, 4)}`,
        grade: s.grade || "11-А",
        group: normalizedGroup === "EXPERIMENTAL" ? "experimental" : "control",
        rawGroup: normalizedGroup,
        role: s.role || "student",
        totalPoints: s.totalPoints || 0,
        level: s.level || 1,
        // Daily visit and streak metrics
        currentStreak: streakData.currentStreak,
        bestStreak: streakData.bestStreak,
        totalActiveDays: streakData.totalActiveDays,
        todayQuestionsCount: streakData.todayQuestionsCount,
        streakGoal: streakData.streakGoal,
        streakCompletedToday: streakData.streakCompletedToday,
        isNewDayVisit: streakData.isNewDayVisit,
        streakReset: streakData.streakReset,
        hasPreTest,
        preTestScore: preTestPercentage,
        preTestRawScore: preTest ? preTest.score : null,
        preTestMaxScore: preTest ? preTest.maxScore : null,
        preTestCompletedAt: preTest ? preTest.completedAt : null,
        // Post test is explicitly locked
        isPostTestUnlocked: false,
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
