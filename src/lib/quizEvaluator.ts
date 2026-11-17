export type QuestionType =
  | "SINGLE_CHOICE"
  | "MULTIPLE_CHOICE"
  | "MATCHING"
  | "SEQUENCE"
  | "TEXT_INPUT"
  | "NUMERIC_INPUT"
  | "NUMBER_COMBINATION"
  | "COMPLEX";

export interface EvaluationResult {
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
  details?: Record<string, unknown>;
}

export function evaluateSingleChoice(
  studentAnswer: { optionId?: string; selectedOptionId?: string } | string,
  correctAnswers: { optionId: string }
): EvaluationResult {
  const chosen = typeof studentAnswer === "string" 
    ? studentAnswer 
    : studentAnswer?.optionId || studentAnswer?.selectedOptionId;

  const isCorrect = Boolean(chosen && chosen === correctAnswers?.optionId);
  return {
    isCorrect,
    pointsEarned: isCorrect ? 1 : 0,
    maxPoints: 1,
    details: { expected: correctAnswers?.optionId, chosen },
  };
}

export function evaluateMultipleChoice(
  studentAnswer: { optionIds?: string[]; selectedOptionIds?: string[] } | string[],
  correctAnswers: { optionIds: string[]; requiredCount?: number }
): EvaluationResult {
  const chosenList = Array.isArray(studentAnswer)
    ? studentAnswer
    : studentAnswer?.optionIds || studentAnswer?.selectedOptionIds || [];

  const expectedSet = new Set(correctAnswers?.optionIds || []);
  const maxPoints = expectedSet.size;

  let pointsEarned = 0;
  for (const id of chosenList) {
    if (expectedSet.has(id)) {
      pointsEarned++;
    }
  }

  const isCorrect = pointsEarned === maxPoints && chosenList.length === maxPoints;

  return {
    isCorrect,
    pointsEarned,
    maxPoints,
    details: {
      expected: Array.from(expectedSet),
      chosen: chosenList,
    },
  };
}

export function evaluateMatching(
  studentAnswer: { pairs?: Array<{ leftId: string; rightId: string }> } | Array<{ leftId: string; rightId: string }>,
  correctAnswers: { pairs: Array<{ leftId: string; rightId: string }> }
): EvaluationResult {
  const studentPairs = Array.isArray(studentAnswer) ? studentAnswer : studentAnswer?.pairs || [];
  const expectedPairs = correctAnswers?.pairs || [];
  const maxPoints = expectedPairs.length;

  const expectedMap = new Map<string, string>();
  for (const p of expectedPairs) {
    expectedMap.set(String(p.leftId), String(p.rightId));
  }

  let pointsEarned = 0;
  for (const sp of studentPairs) {
    const leftKey = String(sp.leftId);
    const rightKey = String(sp.rightId);
    if (expectedMap.get(leftKey) === rightKey) {
      pointsEarned++;
    }
  }

  return {
    isCorrect: pointsEarned === maxPoints,
    pointsEarned,
    maxPoints,
    details: {
      matchedPairsCount: pointsEarned,
      totalPairs: maxPoints,
    },
  };
}

export function evaluateSequence(
  studentAnswer: { orderedItemIds?: string[]; sequence?: string[] } | string[],
  correctAnswers: { orderedItemIds: string[] }
): EvaluationResult {
  const studentSeq = Array.isArray(studentAnswer)
    ? studentAnswer
    : studentAnswer?.orderedItemIds || studentAnswer?.sequence || [];

  const expectedSeq = correctAnswers?.orderedItemIds || [];
  const maxPoints = 3;

  if (studentSeq.length === 0 || expectedSeq.length === 0) {
    return { isCorrect: false, pointsEarned: 0, maxPoints };
  }

  const isExactFullMatch =
    studentSeq.length === expectedSeq.length &&
    studentSeq.every((id, idx) => id === expectedSeq[idx]);

  if (isExactFullMatch) {
    return { isCorrect: true, pointsEarned: 3, maxPoints };
  }

  const firstMatch = studentSeq[0] === expectedSeq[0];
  const lastMatch = studentSeq[studentSeq.length - 1] === expectedSeq[expectedSeq.length - 1];

  let pointsEarned = 0;
  if (firstMatch && lastMatch) {
    pointsEarned = 2;
  } else if (firstMatch || lastMatch) {
    pointsEarned = 1;
  }

  return {
    isCorrect: false,
    pointsEarned,
    maxPoints,
    details: {
      expected: expectedSeq,
      chosen: studentSeq,
    },
  };
}

export function evaluateTextInput(
  studentAnswer: { text?: string } | string,
  correctAnswers: { accepted: string[]; caseSensitive?: boolean }
): EvaluationResult {
  const rawText = typeof studentAnswer === "string" ? studentAnswer : studentAnswer?.text || "";
  const cleaned = rawText.trim();
  const caseSensitive = Boolean(correctAnswers?.caseSensitive);

  const accepted = correctAnswers?.accepted || [];
  const isMatch = accepted.some((item) => {
    if (caseSensitive) {
      return item.trim() === cleaned;
    }
    return item.trim().toLowerCase() === cleaned.toLowerCase();
  });

  return {
    isCorrect: isMatch,
    pointsEarned: isMatch ? 1 : 0,
    maxPoints: 1,
    details: { input: cleaned, accepted },
  };
}

export function evaluateNumericInput(
  studentAnswer: { value?: number | string } | number | string,
  correctAnswers: { value: number; tolerance?: number }
): EvaluationResult {
  const rawVal =
    typeof studentAnswer === "number" || typeof studentAnswer === "string"
      ? studentAnswer
      : studentAnswer?.value;

  const num = typeof rawVal === "string" ? parseFloat(rawVal.replace(",", ".")) : Number(rawVal);
  const target = Number(correctAnswers?.value);
  const tolerance = Number(correctAnswers?.tolerance || 0);

  const isCorrect = !isNaN(num) && Math.abs(num - target) <= tolerance;

  return {
    isCorrect,
    pointsEarned: isCorrect ? 1 : 0,
    maxPoints: 1,
    details: { input: num, target, tolerance },
  };
}

export function evaluateNumberCombination(
  studentAnswer: { combination?: string } | string,
  correctAnswers: { combination: string }
): EvaluationResult {
  const raw =
    typeof studentAnswer === "string" ? studentAnswer : studentAnswer?.combination || "";
  const cleanStudent = raw.replace(/\D/g, "");
  const cleanTarget = String(correctAnswers?.combination || "").replace(/\D/g, "");

  const isCorrect = cleanStudent === cleanTarget;
  return {
    isCorrect,
    pointsEarned: isCorrect ? 3 : 0,
    maxPoints: 3,
    details: { student: cleanStudent, target: cleanTarget },
  };
}

export function evaluateUniversalAnswer(
  question: {
    type: QuestionType | string;
    correctAnswers: Record<string, any>;
    points?: number;
  },
  studentAnswer: any
): EvaluationResult {
  const type = question.type;
  const ca = question.correctAnswers || {};

  switch (type) {
    case "SINGLE_CHOICE":
      return evaluateSingleChoice(studentAnswer, ca as any);
    case "MULTIPLE_CHOICE":
      return evaluateMultipleChoice(studentAnswer, ca as any);
    case "MATCHING":
      return evaluateMatching(studentAnswer, ca as any);
    case "SEQUENCE":
      return evaluateSequence(studentAnswer, ca as any);
    case "TEXT_INPUT":
      return evaluateTextInput(studentAnswer, ca as any);
    case "NUMERIC_INPUT":
      return evaluateNumericInput(studentAnswer, ca as any);
    case "NUMBER_COMBINATION":
      return evaluateNumberCombination(studentAnswer, ca as any);
    default:
      return evaluateSingleChoice(studentAnswer, ca as any);
  }
}

export function getDifficultyXpRate(difficulty?: string | null): number {
  switch (difficulty?.toUpperCase()) {
    case "HARD":
      return 35;
    case "MEDIUM":
      return 20;
    case "EASY":
    default:
      return 10;
  }
}

export function calculateXpForAnswer(
  pointsAwarded: number,
  difficulty?: string | null
): number {
  if (pointsAwarded <= 0) return 0;
  const rate = getDifficultyXpRate(difficulty);
  return pointsAwarded * rate;
}

export function getDifficultyLabel(difficulty?: string | null): {
  label: string;
  badgeClass: string;
  rate: number;
} {
  const norm = (difficulty || "EASY").toUpperCase();
  switch (norm) {
    case "HARD":
      return {
        label: "Складне",
        badgeClass: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30",
        rate: 35,
      };
    case "MEDIUM":
      return {
        label: "Середнє",
        badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
        rate: 20,
      };
    case "EASY":
    default:
      return {
        label: "Легке",
        badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        rate: 10,
      };
  }
}
