import {
  evaluateSingleChoice,
  evaluateMultipleChoice,
  evaluateMatching,
  evaluateSequence,
  evaluateTextInput,
  evaluateNumericInput,
  evaluateNumberCombination,
  evaluateUniversalAnswer,
} from "../src/lib/quizEvaluator.ts";

function assert(condition, message) {
  if (!condition) {
    console.error("FAIL:", message);
    process.exit(1);
  }
  console.log("PASS:", message);
}

// 1. Single Choice
const sc1 = evaluateSingleChoice("B", { optionId: "B" });
assert(sc1.isCorrect && sc1.pointsEarned === 1, "Single choice correct match");

const sc2 = evaluateSingleChoice("A", { optionId: "B" });
assert(!sc2.isCorrect && sc2.pointsEarned === 0, "Single choice incorrect match");

// 2. Multiple Choice
const mc1 = evaluateMultipleChoice(["A", "C", "D"], { optionIds: ["A", "C", "D"] });
assert(mc1.isCorrect && mc1.pointsEarned === 3, "Multiple choice 3/3");

const mc2 = evaluateMultipleChoice(["A", "C"], { optionIds: ["A", "C", "D"] });
assert(!mc2.isCorrect && mc2.pointsEarned === 2, "Multiple choice partial 2/3");

// 3. Matching
const m1 = evaluateMatching(
  [
    { leftId: "1", rightId: "A" },
    { leftId: "2", rightId: "C" },
    { leftId: "3", rightId: "B" },
    { leftId: "4", rightId: "D" },
  ],
  {
    pairs: [
      { leftId: "1", rightId: "A" },
      { leftId: "2", rightId: "C" },
      { leftId: "3", rightId: "B" },
      { leftId: "4", rightId: "D" },
    ],
  }
);
assert(m1.isCorrect && m1.pointsEarned === 4, "Matching 4/4 pairs");

const m2 = evaluateMatching(
  [
    { leftId: "1", rightId: "A" },
    { leftId: "2", rightId: "B" }, // wrong
    { leftId: "3", rightId: "C" }, // wrong
    { leftId: "4", rightId: "D" },
  ],
  {
    pairs: [
      { leftId: "1", rightId: "A" },
      { leftId: "2", rightId: "C" },
      { leftId: "3", rightId: "B" },
      { leftId: "4", rightId: "D" },
    ],
  }
);
assert(!m2.isCorrect && m2.pointsEarned === 2, "Matching partial 2/4 pairs");

// 4. Sequence
const seq1 = evaluateSequence(["B", "D", "C", "A"], {
  orderedItemIds: ["B", "D", "C", "A"],
});
assert(seq1.isCorrect && seq1.pointsEarned === 3, "Sequence full match (3 points)");

const seq2 = evaluateSequence(["B", "A", "C", "A"], {
  orderedItemIds: ["B", "D", "C", "A"],
});
assert(!seq2.isCorrect && seq2.pointsEarned === 2, "Sequence first and last match (2 points)");

// 5. Text Input
const txt1 = evaluateTextInput("Універсал", {
  accepted: ["універсал", "перший універсал"],
});
assert(txt1.isCorrect && txt1.pointsEarned === 1, "Text input case-insensitive");

// 6. Numeric Input
const num1 = evaluateNumericInput(1917, { value: 1917 });
assert(num1.isCorrect && num1.pointsEarned === 1, "Numeric input exact");

// 7. Number Combination
const comb1 = evaluateNumberCombination("246", { combination: "246" });
assert(comb1.isCorrect && comb1.pointsEarned === 3, "Number combination exact");

// 8. Universal dispatcher
const u1 = evaluateUniversalAnswer(
  { type: "MATCHING", correctAnswers: { pairs: [{ leftId: "1", rightId: "A" }] } },
  [{ leftId: "1", rightId: "A" }]
);
assert(u1.isCorrect && u1.pointsEarned === 1, "Universal dispatcher for MATCHING");

console.log("\nAll evaluation unit tests passed successfully!");
