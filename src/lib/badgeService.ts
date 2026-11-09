import { BADGES_CATALOG, type BadgeDefinition } from "@/data/badges";

export interface StudentProgressForBadges {
  group: string; // "EXPERIMENTAL" | "CONTROL" | "experimental" | "control"
  hasPreTest: boolean;
  preTestScore?: number | null;
  hasPostTest: boolean;
  postTestScore?: number | null;
  practiceCount: number;
  currentStreak: number;
  bestStreak: number;
}

export interface EvaluatedBadge extends BadgeDefinition {
  isUnlocked: boolean;
  progressText?: string;
  progressPercent?: number;
  unlockedAtLabel?: string;
}

/**
 * Evaluates which badges are earned by a student based on their progress.
 * NOTE: According to research methodology, badges are only available for the experimental group.
 */
export function evaluateStudentBadges(
  progress: StudentProgressForBadges
): {
  isEligible: boolean;
  badges: EvaluatedBadge[];
  unlockedCount: number;
  totalCount: number;
} {
  const isExp = (progress.group || "").toLowerCase() === "experimental";

  if (!isExp) {
    // Control group does not receive gamification badges
    return {
      isEligible: false,
      badges: BADGES_CATALOG.map((b) => ({
        ...b,
        isUnlocked: false,
        progressText: "Тільки для експериментальної групи",
        progressPercent: 0,
      })),
      unlockedCount: 0,
      totalCount: BADGES_CATALOG.length,
    };
  }

  const effectiveStreak = Math.max(progress.currentStreak || 0, progress.bestStreak || 0);
  const practiceCount = progress.practiceCount || 0;
  const hasPreTest = Boolean(progress.hasPreTest);
  const hasPostTest = Boolean(progress.hasPostTest);
  const hasPerfectTest =
    (progress.preTestScore !== null && progress.preTestScore !== undefined && progress.preTestScore >= 100) ||
    (progress.postTestScore !== null && progress.postTestScore !== undefined && progress.postTestScore >= 100);

  const evaluated: EvaluatedBadge[] = BADGES_CATALOG.map((b) => {
    let isUnlocked = false;
    let progressText = "";
    let progressPercent = 0;

    switch (b.id) {
      case "first_test":
        isUnlocked = hasPreTest;
        progressText = isUnlocked ? "Виконано" : "Пройдіть вхідний тест";
        progressPercent = isUnlocked ? 100 : 0;
        break;

      case "streak_3":
        isUnlocked = effectiveStreak >= 3;
        progressText = isUnlocked
          ? `Серію 3 дні досягнуто (${effectiveStreak} дн.)`
          : `Прогрес: ${Math.min(effectiveStreak, 3)}/3 днів`;
        progressPercent = Math.min(100, Math.round((effectiveStreak / 3) * 100));
        break;

      case "streak_7":
        isUnlocked = effectiveStreak >= 7;
        progressText = isUnlocked
          ? `Серію 7 днів досягнуто (${effectiveStreak} дн.)`
          : `Прогрес: ${Math.min(effectiveStreak, 7)}/7 днів`;
        progressPercent = Math.min(100, Math.round((effectiveStreak / 7) * 100));
        break;

      case "perfect_100":
        isUnlocked = hasPerfectTest;
        progressText = isUnlocked
          ? "Ідеальний результат 100%!"
          : "Найкращий результат: " +
            Math.max(progress.preTestScore || 0, progress.postTestScore || 0) +
            "%";
        progressPercent = isUnlocked
          ? 100
          : Math.max(progress.preTestScore || 0, progress.postTestScore || 0);
        break;

      case "tasks_10":
        isUnlocked = practiceCount >= 10;
        progressText = isUnlocked ? "Виконано (10+ завдань)" : `Прогрес: ${Math.min(practiceCount, 10)}/10`;
        progressPercent = Math.min(100, Math.round((practiceCount / 10) * 100));
        break;

      case "tasks_25":
        isUnlocked = practiceCount >= 25;
        progressText = isUnlocked ? "Виконано (25+ завдань)" : `Прогрес: ${Math.min(practiceCount, 25)}/25`;
        progressPercent = Math.min(100, Math.round((practiceCount / 25) * 100));
        break;

      case "tasks_50":
        isUnlocked = practiceCount >= 50;
        progressText = isUnlocked ? "Виконано (50+ завдань)" : `Прогрес: ${Math.min(practiceCount, 50)}/50`;
        progressPercent = Math.min(100, Math.round((practiceCount / 50) * 100));
        break;

      case "master_knowledge":
        isUnlocked = hasPostTest;
        progressText = isUnlocked ? "Курс та Post-test успішно пройдено!" : "Очікує складання Post-test";
        progressPercent = isUnlocked ? 100 : hasPreTest ? 50 : 0;
        break;
    }

    return {
      ...b,
      isUnlocked,
      progressText,
      progressPercent,
    };
  });

  const unlockedCount = evaluated.filter((b) => b.isUnlocked).length;

  return {
    isEligible: true,
    badges: evaluated,
    unlockedCount,
    totalCount: evaluated.length,
  };
}
