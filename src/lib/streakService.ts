import type { Pool, PoolClient, Client } from "pg";

export type DbClient = Pool | PoolClient | Client;

export function getKyivDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Kyiv",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

export function getCalendarDayDiff(dateStrA: string, dateStrB: string): number {
  const d1 = new Date(dateStrA + "T00:00:00Z");
  const d2 = new Date(dateStrB + "T00:00:00Z");
  const diffMs = d1.getTime() - d2.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export interface StreakVisitResult {
  totalActiveDays: number;
  currentStreak: number;
  bestStreak: number;
  todayQuestionsCount: number;
  streakGoal: number;
  streakCompletedToday: boolean;
  isNewDayVisit: boolean;
  streakReset: boolean;
}

export async function recordDailyVisit(
  client: DbClient,
  studentId: string
): Promise<StreakVisitResult> {
  const todayStr = getKyivDateString();

  const res = await client.query(
    `SELECT 
      id,
      "totalActiveDays",
      "lastVisitDate",
      "currentStreak",
      "bestStreak",
      "lastStreakDate",
      "todayQuestionsCount",
      "todayQuestionsDate"
    FROM "Student"
    WHERE id = $1
    LIMIT 1;`,
    [studentId]
  );

  if (res.rows.length === 0) {
    return {
      totalActiveDays: 0,
      currentStreak: 0,
      bestStreak: 0,
      todayQuestionsCount: 0,
      streakGoal: 5,
      streakCompletedToday: false,
      isNewDayVisit: false,
      streakReset: false,
    };
  }

  const s = res.rows[0];

  let totalActiveDays = Number(s.totalActiveDays || 0);
  let currentStreak = Number(s.currentStreak || 0);
  let bestStreak = Number(s.bestStreak || 0);
  let todayQuestionsCount = Number(s.todayQuestionsCount || 0);

  const lastVisitStr = s.lastVisitDate ? getKyivDateString(new Date(s.lastVisitDate)) : null;
  const lastStreakStr = s.lastStreakDate ? getKyivDateString(new Date(s.lastStreakDate)) : null;
  const todayQuestionsDateStr = s.todayQuestionsDate ? getKyivDateString(new Date(s.todayQuestionsDate)) : null;

  let isNewDayVisit = false;
  let streakReset = false;

  if (!lastVisitStr || lastVisitStr !== todayStr) {
    totalActiveDays += 1;
    isNewDayVisit = true;
  }

  if (!todayQuestionsDateStr || todayQuestionsDateStr !== todayStr) {
    todayQuestionsCount = 0;
  }

  if (lastStreakStr) {
    const diff = getCalendarDayDiff(todayStr, lastStreakStr);
    if (diff >= 2 && currentStreak > 0) {
      currentStreak = 0;
      streakReset = true;
    }
  }

  await client.query(
    `UPDATE "Student"
     SET 
       "totalActiveDays" = $1,
       "lastVisitDate" = NOW(),
       "currentStreak" = $2,
       "todayQuestionsCount" = $3,
       "todayQuestionsDate" = CASE 
         WHEN $4::boolean THEN NOW() 
         ELSE "todayQuestionsDate" 
       END
     WHERE id = $5;`,
    [
      totalActiveDays,
      currentStreak,
      todayQuestionsCount,
      !todayQuestionsDateStr || todayQuestionsDateStr !== todayStr,
      studentId,
    ]
  );

  return {
    totalActiveDays,
    currentStreak,
    bestStreak,
    todayQuestionsCount,
    streakGoal: 5,
    streakCompletedToday: lastStreakStr === todayStr,
    isNewDayVisit,
    streakReset,
  };
}

export interface QuestionStreakProgressResult {
  streakIncremented: boolean;
  currentStreak: number;
  bestStreak: number;
  todayQuestionsCount: number;
  streakGoal: number;
  streakCompletedToday: boolean;
}

export async function recordQuestionAnswerStreak(
  client: DbClient,
  studentId: string,
  questionsCount: number = 1
): Promise<QuestionStreakProgressResult> {
  const todayStr = getKyivDateString();

  const res = await client.query(
    `SELECT 
      id,
      "currentStreak",
      "bestStreak",
      "lastStreakDate",
      "todayQuestionsCount",
      "todayQuestionsDate"
    FROM "Student"
    WHERE id = $1
    LIMIT 1;`,
    [studentId]
  );

  if (res.rows.length === 0) {
    return {
      streakIncremented: false,
      currentStreak: 0,
      bestStreak: 0,
      todayQuestionsCount: 0,
      streakGoal: 5,
      streakCompletedToday: false,
    };
  }

  const s = res.rows[0];

  let currentStreak = Number(s.currentStreak || 0);
  let bestStreak = Number(s.bestStreak || 0);
  const lastStreakStr = s.lastStreakDate ? getKyivDateString(new Date(s.lastStreakDate)) : null;
  const todayQuestionsDateStr = s.todayQuestionsDate ? getKyivDateString(new Date(s.todayQuestionsDate)) : null;

  let todayQuestionsCount = 0;
  if (todayQuestionsDateStr === todayStr) {
    todayQuestionsCount = Number(s.todayQuestionsCount || 0) + questionsCount;
  } else {
    todayQuestionsCount = questionsCount;
  }

  let streakIncremented = false;
  let streakCompletedToday = lastStreakStr === todayStr;

  if (todayQuestionsCount >= 5 && !streakCompletedToday) {
    if (lastStreakStr) {
      const diff = getCalendarDayDiff(todayStr, lastStreakStr);
      if (diff === 1) {
        currentStreak += 1;
      } else {
        currentStreak = 1;
      }
    } else {
      currentStreak = 1;
    }

    if (currentStreak > bestStreak) {
      bestStreak = currentStreak;
    }

    streakIncremented = true;
    streakCompletedToday = true;

    await client.query(
      `UPDATE "Student"
       SET 
         "currentStreak" = $1,
         "bestStreak" = $2,
         "lastStreakDate" = NOW(),
         "todayQuestionsCount" = $3,
         "todayQuestionsDate" = NOW()
       WHERE id = $4;`,
      [currentStreak, bestStreak, todayQuestionsCount, studentId]
    );
  } else {
    await client.query(
      `UPDATE "Student"
       SET 
         "todayQuestionsCount" = $1,
         "todayQuestionsDate" = NOW()
       WHERE id = $2;`,
      [todayQuestionsCount, studentId]
    );
  }

  return {
    streakIncremented,
    currentStreak,
    bestStreak,
    todayQuestionsCount,
    streakGoal: 5,
    streakCompletedToday,
  };
}
