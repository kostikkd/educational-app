import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Query users joined with Student and their pre/post test results
    const query = `
      SELECT 
        COALESCE(s.id, u.id) as id,
        u.name,
        COALESCE(s.code, u.code) as code,
        LOWER(COALESCE(s."group", u."group", 'experimental')) as group,
        COALESCE(s.grade, u.grade, '11-А') as grade,
        COALESCE(s."totalPoints", 0) as xp,
        COALESCE(s."currentStreak", 0) as streak_days,
        COALESCE(s."bestStreak", 0) as best_streak,
        COALESCE(s."totalActiveDays", 0) as total_active_days,
        s."conspectusRead" as conspectus_read,
        COALESCE(p_cnt.practice_count, 0) as practice_count,
        u."createdAt" as created_at,
        tr_pre.score as pre_score,
        tr_pre."maxScore" as pre_max_score,
        tr_pre."durationMs" as pre_duration_ms,
        tr_post.score as post_score,
        tr_post."maxScore" as post_max_score,
        tr_post."durationMs" as post_duration_ms,
        sf.satisfaction as survey_satisfaction,
        sf."materialMastery" as survey_mastery,
        sf.engagement as survey_engagement,
        sf.recommend as survey_recommend,
        sf."likedMost" as survey_liked,
        sf."difficultyFeedback" as survey_difficulty,
        sf.suggestions as survey_suggestions,
        sf."createdAt" as survey_created_at
      FROM "user" u
      LEFT JOIN "Student" s ON s."userId" = u.id OR s.id = u.id
      LEFT JOIN LATERAL (
        SELECT COUNT(DISTINCT "questionId") as practice_count
        FROM "QuizAttempt"
        WHERE "studentId" = COALESCE(s.id, u.id)
      ) p_cnt ON true
      LEFT JOIN LATERAL (
        SELECT score, "maxScore", "durationMs"
        FROM "TestResult"
        WHERE "studentId" = COALESCE(s.id, u.id) AND type = 'PRE_TEST'
        ORDER BY "completedAt" DESC
        LIMIT 1
      ) tr_pre ON true
      LEFT JOIN LATERAL (
        SELECT score, "maxScore", "durationMs"
        FROM "TestResult"
        WHERE "studentId" = COALESCE(s.id, u.id) AND type = 'POST_TEST'
        ORDER BY "completedAt" DESC
        LIMIT 1
      ) tr_post ON true
      LEFT JOIN LATERAL (
        SELECT satisfaction, "materialMastery", engagement, recommend, "likedMost", "difficultyFeedback", suggestions, "createdAt"
        FROM "SurveyFeedback"
        WHERE "studentId" = COALESCE(s.id, u.id)
        ORDER BY "createdAt" DESC
        LIMIT 1
      ) sf ON true
      ORDER BY u."createdAt" DESC;
    `;

    const res = await pool.query(query);

    const students = res.rows.map((row) => {
      const isExp = row.group === "experimental";
      const createdDate = row.created_at ? new Date(row.created_at) : new Date();

      let preTestScore: number | null = null;
      if (row.pre_score !== null && row.pre_max_score > 0) {
        preTestScore = Math.round((Number(row.pre_score) / Number(row.pre_max_score)) * 100);
      }

      let postTestScore: number | null = null;
      if (row.post_score !== null && row.post_max_score > 0) {
        postTestScore = Math.round((Number(row.post_score) / Number(row.post_max_score)) * 100);
      }

      const delta =
        preTestScore !== null && postTestScore !== null ? postTestScore - preTestScore : null;

      let status: "Не розпочато" | "Вхідний тест" | "Навчання" | "Вихідний тест" | "Завершено" = "Не розпочато";
      if (postTestScore !== null) {
        status = "Завершено";
      } else if (preTestScore !== null) {
        status = "Навчання";
      } else {
        status = "Вхідний тест";
      }

      return {
        id: row.id,
        name: row.name || "Учень",
        code: row.code || `SQ-${row.id.slice(0, 4)}`,
        group: isExp ? "experimental" : "control",
        grade: row.grade || "11-А",
        preTestScore,
        postTestScore,
        delta,
        xp: row.xp || 0,
        streakDays: row.streak_days || 0,
        bestStreak: row.best_streak || 0,
        totalActiveDays: row.total_active_days || 0,
        conspectusRead: Boolean(row.conspectus_read),
        practiceCount: Number(row.practice_count || 0),
        preDurationMs: row.pre_duration_ms || null,
        postDurationMs: row.post_duration_ms || null,
        status,
        survey: row.survey_satisfaction !== null ? {
          satisfaction: row.survey_satisfaction,
          materialMastery: row.survey_mastery,
          engagement: row.survey_engagement,
          recommend: row.survey_recommend,
          likedMost: row.survey_liked,
          difficultyFeedback: row.survey_difficulty,
          suggestions: row.survey_suggestions,
          createdAt: row.survey_created_at,
        } : null,
        lastActive: createdDate.toLocaleDateString("uk-UA", {
          day: "2-digit",
          month: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
    });

    return NextResponse.json({ ok: true, students });
  } catch (error: unknown) {
    console.error("Failed to fetch admin students:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Database query failed" },
      { status: 500 }
    );
  }
}
