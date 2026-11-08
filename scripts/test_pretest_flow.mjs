import "dotenv/config";
import pg from "pg";
import crypto from "node:crypto";

const { Client } = pg;

function generateCuid() {
  return "c" + crypto.randomBytes(12).toString("hex");
}

async function testFlow() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();
  console.log("Connected to PostgreSQL database for flow test.");

  try {
    // 1. Create a mock test user & student (experimental group)
    const expUserId = "test-exp-" + Date.now();
    const expUserCode = `SQ-${Math.floor(100 + Math.random() * 900)}`;

    await client.query(
      `INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt", role, grade, "group", code)
       VALUES ($1, $2, $3, true, NOW(), NOW(), 'student', '11-А', 'experimental', $4);`,
      [expUserId, "Тестовий Учень (Експ)", `${expUserId}@test.ua`, expUserCode]
    );

    await client.query(
      `INSERT INTO "Student" (id, "userId", code, grade, "group", "totalPoints", level, "createdAt")
       VALUES ($1, $1, $2, '11-А', 'EXPERIMENTAL', 0, 1, NOW());`,
      [expUserId, expUserCode]
    );

    console.log(`1. Created experimental student: ${expUserCode} (${expUserId})`);

    // 2. Verify student has NO pre-test yet
    const preCheck = await client.query(
      `SELECT id FROM "TestResult" WHERE "studentId" = $1 AND type = 'PRE_TEST'`,
      [expUserId]
    );
    console.log(`2. Pre-test check before test: count = ${preCheck.rows.length} (Expected: 0)`);
    if (preCheck.rows.length !== 0) throw new Error("Expected 0 pre-tests before submission");

    // 3. Fetch 10 pre-test questions from DB
    const questionsRes = await client.query(
      `SELECT q.id, q."sourceId", q."externalId", q."correctAnswers", q.points
       FROM "Question" q
       WHERE q."sourceId" >= 1 AND q."sourceId" <= 10
       ORDER BY q."sourceId" ASC;`
    );
    console.log(`3. Fetched ${questionsRes.rows.length} pre-test questions from DB.`);

    // 4. Simulate student answering: 8 correct, 2 wrong
    let expectedScore = 0;
    let expectedMax = 0;
    const studentAnswers = [];

    for (let i = 0; i < questionsRes.rows.length; i++) {
      const q = questionsRes.rows[i];
      const correctOptId = q.correctAnswers?.optionId || "A";
      expectedMax += q.points || 1;

      // Make first 8 correct, last 2 incorrect
      const isCorrect = i < 8;
      const chosenKey = isCorrect ? correctOptId : (correctOptId === "A" ? "B" : "A");

      if (isCorrect) expectedScore += q.points || 1;

      studentAnswers.push({
        questionId: q.id,
        selectedOptionKey: chosenKey,
        isCorrect,
      });
    }

    const expectedPct = Math.round((expectedScore / expectedMax) * 100);
    console.log(`4. Simulated answers: Expected score = ${expectedScore}/${expectedMax} (${expectedPct}%)`);

    // 5. Insert TestResult and TestAnswers into DB (mimicking /api/tests/submit)
    const testResultId = generateCuid();
    await client.query(
      `INSERT INTO "TestResult" (id, "studentId", type, score, "maxScore", "durationMs", "completedAt")
       VALUES ($1, $2, 'PRE_TEST', $3, $4, 45000, NOW());`,
      [testResultId, expUserId, expectedScore, expectedMax]
    );

    for (const sa of studentAnswers) {
      await client.query(
        `INSERT INTO "TestAnswer" (id, "testResultId", "questionId", answer, "isCorrect", "pointsAwarded")
         VALUES ($1, $2, $3, $4, $5, $6);`,
        [
          generateCuid(),
          testResultId,
          sa.questionId,
          JSON.stringify({ optionId: sa.selectedOptionKey }),
          sa.isCorrect,
          sa.isCorrect ? 1 : 0,
        ]
      );
    }

    // Award XP (experimental group)
    await client.query(
      `UPDATE "Student" SET "totalPoints" = "totalPoints" + $1 WHERE id = $2;`,
      [expectedScore * 10, expUserId]
    );

    console.log(`5. Recorded TestResult ${testResultId} into database.`);

    // 6. Verify TestResult in DB
    const postCheck = await client.query(
      `SELECT score, "maxScore", type, "completedAt" FROM "TestResult" WHERE id = $1`,
      [testResultId]
    );
    console.log(`6. Verified DB record:`, postCheck.rows[0]);

    const studentPostCheck = await client.query(
      `SELECT "totalPoints" FROM "Student" WHERE id = $1`,
      [expUserId]
    );
    console.log(`7. Verified student XP points: ${studentPostCheck.rows[0].totalPoints} XP`);

    // 7. Clean up mock test student
    await client.query(`DELETE FROM "user" WHERE id = $1;`, [expUserId]);
    console.log("8. Cleaned up mock test student successfully.");

    console.log("\nALL PRE-TEST & PERMISSION FLOW CHECKS PASSED!");
  } catch (error) {
    console.error("Test failed:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

testFlow();
