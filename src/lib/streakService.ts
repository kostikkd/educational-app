import type { Pool, PoolClient, Client } from "pg";

export type DbClient = Pool | PoolClient | Client;

/**
 * Отримує поточну календарну дату в часовому поясі України (Europe/Kyiv) у форматі YYYY-MM-DD.
 */
export function getKyivDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Kyiv",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date); // повертає YYYY-MM-DD
}

/**
 * Розраховує різницю в днях між двома датами у форматі YYYY-MM-DD (dateA - dateB).
 * 0  = той самий день
 * 1  = вчора (послідовний день)
 * >=2 = пропущено один або більше днів
 */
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

/**
 * Фіксує щоденний візит користувача на сайт та перевіряє активність стріку.
 * - Якщо це новий календарний день — додає +1 до totalActiveDays.
 * - Якщо користувач пропустив день (>= 2 днів від останнього виконаного стріку) — скидає currentStreak до 0.
 * - Якщо настав новий день — скидає лічильник сьогоднішніх питань до 0.
 */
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

  // 1. Перевірка нового дня відвідування
  if (!lastVisitStr || lastVisitStr !== todayStr) {
    totalActiveDays += 1;
    isNewDayVisit = true;
  }

  // 2. Скидання сьогоднішнього лічильника питань, якщо настала нова календарна доба
  if (!todayQuestionsDateStr || todayQuestionsDateStr !== todayStr) {
    todayQuestionsCount = 0;
  }

  // 3. Перевірка розриву стріку (якщо користувач не заходив / не робив завдань день або більше)
  // Якщо lastStreakDate був 2 або більше днів тому (вчорашній день пропущено)
  if (lastStreakStr) {
    const diff = getCalendarDayDiff(todayStr, lastStreakStr);
    if (diff >= 2 && currentStreak > 0) {
      currentStreak = 0;
      streakReset = true;
    }
  }

  // 4. Оновлюємо стан студента в базі даних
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

/**
 * Реєструє виконання навчальних завдань (питань) та нараховує стрік (+1 при досягненні 5 питань на день).
 */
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

  // Оновлюємо лічильник за сьогодні
  let todayQuestionsCount = 0;
  if (todayQuestionsDateStr === todayStr) {
    todayQuestionsCount = Number(s.todayQuestionsCount || 0) + questionsCount;
  } else {
    todayQuestionsCount = questionsCount;
  }

  let streakIncremented = false;
  let streakCompletedToday = lastStreakStr === todayStr;

  // Умова: юзер зробив 5 або більше питань за сьогодні і стрік за сьогодні ще не зараховано
  if (todayQuestionsCount >= 5 && !streakCompletedToday) {
    if (lastStreakStr) {
      const diff = getCalendarDayDiff(todayStr, lastStreakStr);
      if (diff === 1) {
        // Продовжуємо вчорашній стрік
        currentStreak += 1;
      } else {
        // Був пропуск або новий старт
        currentStreak = 1;
      }
    } else {
      // Перший стрік у житті користувача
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
    // Просто оновлюємо кількість відповідей за сьогодні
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
