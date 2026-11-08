import "dotenv/config";
import fs from "node:fs";
import crypto from "node:crypto";
import pg from "pg";

const { Client } = pg;

function generateCuid() {
  return "c" + crypto.randomBytes(12).toString("hex");
}

function getInstruction(q) {
  if (q.stimulus?.instruction) return q.stimulus.instruction;
  if (q.type === "matching" || q.responseType === "matching") {
    return "Установіть відповідність (логічні пари) між елементами.";
  }
  if (q.type === "ordering" || q.responseType === "ordering") {
    return "Розташуйте події в хронологічній послідовності.";
  }
  if (q.type === "multiple_select" || q.responseType === "multiple_select") {
    return "Оберіть усі правильні відповіді.";
  }
  if (q.type === "source_analysis") {
    return "Прочитайте уривок з історичного джерела та оберіть правильну відповідь.";
  }
  if (q.type === "image_choice") {
    return "Розгляньте портрет діяча та оберіть правильну відповідь.";
  }
  return "Оберіть один правильний варіант відповіді.";
}

function mapQuestionType(responseType) {
  switch (responseType) {
    case "matching":
      return "MATCHING";
    case "ordering":
      return "SEQUENCE";
    case "multiple_select":
      return "MULTIPLE_CHOICE";
    case "single_choice":
    default:
      return "SINGLE_CHOICE";
  }
}

function getPoints(type) {
  switch (type) {
    case "MATCHING":
      return 4;
    case "SEQUENCE":
      return 3;
    case "MULTIPLE_CHOICE":
      return 3;
    case "SINGLE_CHOICE":
    default:
      return 1;
  }
}

function getDifficulty(sourceId) {
  if (sourceId <= 20) return "EASY";
  if (sourceId <= 46) return "MEDIUM";
  return "HARD";
}

async function importDataset() {
  const filePath = "/Users/kostiadonchenko/Downloads/ukrainian_revolution_60_questions.json";
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const rawJson = fs.readFileSync(filePath, "utf-8");
  const dataset = JSON.parse(rawJson);

  console.log(`Loaded dataset "${dataset.title}" (${dataset.questions.length} questions).`);

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();
  console.log("Connected to PostgreSQL database.");

  try {
    await client.query("BEGIN;");

    // 1. Find or create Topic
    const topicTitle = dataset.title || "Початок Української революції 1917–1921 років";
    const topicDesc = dataset.description || "Авторський тренувальний банк із 60 завдань у форматі ЗНО/НМТ";

    let topicId;
    const existingTopic = await client.query(
      `SELECT id FROM "Topic" WHERE title ILIKE $1 LIMIT 1;`,
      ["%Українськ%революці%"]
    );

    if (existingTopic.rows.length > 0) {
      topicId = existingTopic.rows[0].id;
      await client.query(
        `UPDATE "Topic" SET title = $1, description = $2 WHERE id = $3;`,
        [topicTitle, topicDesc, topicId]
      );
      console.log(`Updated existing Topic (id: ${topicId})`);
    } else {
      topicId = generateCuid();
      await client.query(
        `INSERT INTO "Topic" (id, title, description, "order") VALUES ($1, $2, $3, $4);`,
        [topicId, topicTitle, topicDesc, 1]
      );
      console.log(`Created new Topic (id: ${topicId})`);
    }

    // 2. Delete existing questions and all related options & media
    console.log("Deleting old questions...");
    const delRes = await client.query(`DELETE FROM "Question";`);
    console.log(`Deleted ${delRes.rowCount} old questions.`);

    // 3. Insert 60 questions
    console.log("Importing 60 questions...");
    let questionIndex = 0;

    for (const q of dataset.questions) {
      questionIndex++;
      const qId = generateCuid();
      const mappedType = mapQuestionType(q.responseType);
      const points = getPoints(mappedType);
      const difficulty = getDifficulty(q.sourceId || questionIndex);
      const instruction = getInstruction(q);

      const stimulusType = q.stimulus?.type || (q.type === "source_analysis" ? "historical_quote" : null);
      const stimulusText = q.stimulus?.text || null;
      const stimulusInstruction = q.stimulus?.instruction || null;

      // Primary media (for backward compatibility and thumbnail display)
      let mediaUrl = null;
      let mediaType = null;
      if (Array.isArray(q.media) && q.media.length > 0) {
        mediaUrl = q.media[0].url;
        mediaType = q.media[0].type === "image" ? "PORTRAIT" : "IMAGE";
      }

      // Metadata combining author's metadata and stimulus verification
      const metadata = {
        ...(q.metadata || {}),
        stimulusVerificationStatus: q.stimulus?.verificationStatus || null,
        originalType: q.type,
        originalResponseType: q.responseType,
        sourceDocument: dataset.sourceDocument || null,
      };

      // Standardize correctAnswers JSONB
      let correctAnswers = null;
      if (mappedType === "SINGLE_CHOICE") {
        correctAnswers = { optionId: q.correctAnswer?.optionId || "A" };
      } else if (mappedType === "MULTIPLE_CHOICE") {
        correctAnswers = {
          optionIds: q.correctAnswer?.optionIds || [],
          requiredCount: q.correctAnswer?.optionIds?.length || 3,
        };
      } else if (mappedType === "MATCHING") {
        correctAnswers = { pairs: q.correctAnswer?.pairs || [] };
      } else if (mappedType === "SEQUENCE") {
        correctAnswers = { orderedItemIds: q.correctAnswer?.orderedItemIds || [] };
      }

      await client.query(
        `INSERT INTO "Question" (
          id, "externalId", "sourceId", "topicId", "type",
          text, instruction,
          "stimulusType", "stimulusText", "stimulusInstruction",
          "mediaUrl", "mediaType",
          "correctAnswers", explanation, difficulty, points, "order", "isTestItem",
          metadata
        ) VALUES (
          $1, $2, $3, $4, $5,
          $6, $7,
          $8, $9, $10,
          $11, $12,
          $13, $14, $15, $16, $17, $18,
          $19
        );`,
        [
          qId,
          q.id,
          q.sourceId || questionIndex,
          topicId,
          mappedType,
          q.questionText,
          instruction,
          stimulusType,
          stimulusText,
          stimulusInstruction,
          mediaUrl,
          mediaType,
          JSON.stringify(correctAnswers),
          q.explanation || null,
          difficulty,
          points,
          questionIndex,
          false,
          JSON.stringify(metadata),
        ]
      );

      // Insert media attachments into QuestionMedia
      if (Array.isArray(q.media) && q.media.length > 0) {
        let mediaOrder = 1;
        for (const m of q.media) {
          const qmId = m.id || generateCuid();
          const qmType = m.type === "image" ? "PORTRAIT" : "IMAGE";
          const mediaMeta = {
            licenseStatus: m.licenseStatus || null,
            accessibilityNote: m.accessibilityNote || null,
          };

          await client.query(
            `INSERT INTO "QuestionMedia" (
              id, "questionId", url, "type", alt, role, attribution, "order", "sourceUrl", metadata
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);`,
            [
              qmId,
              qId,
              m.url,
              qmType,
              m.alt || null,
              m.role || "question_stimulus",
              m.attribution || null,
              mediaOrder++,
              m.url,
              JSON.stringify(mediaMeta),
            ]
          );
        }
      }

      // Insert Options
      if (mappedType === "SINGLE_CHOICE" || mappedType === "MULTIPLE_CHOICE") {
        if (Array.isArray(q.options)) {
          let optOrder = 1;
          for (const opt of q.options) {
            const isCorrect =
              mappedType === "SINGLE_CHOICE"
                ? opt.id === q.correctAnswer?.optionId
                : (q.correctAnswer?.optionIds || []).includes(opt.id);

            await client.query(
              `INSERT INTO "Option" (
                id, "questionId", "key", label, text, "isCorrect", "order", "subGroup", "matchKey", "mediaUrl", metadata
              ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);`,
              [
                generateCuid(),
                qId,
                opt.id,
                opt.label || opt.id,
                opt.text,
                isCorrect,
                optOrder++,
                null,
                null,
                null,
                null,
              ]
            );
          }
        }
      } else if (mappedType === "MATCHING") {
        const pairs = q.correctAnswer?.pairs || [];
        const leftPairMap = new Map();
        const rightPairMap = new Map();
        for (const p of pairs) {
          leftPairMap.set(p.leftId, p.rightId);
          rightPairMap.set(p.rightId, p.leftId);
        }

        // Left items
        if (q.matching?.leftItems) {
          let leftOrder = 1;
          for (const item of q.matching.leftItems) {
            const matchedRight = leftPairMap.get(item.id) || null;
            await client.query(
              `INSERT INTO "Option" (
                id, "questionId", "key", label, text, "isCorrect", "order", "subGroup", "matchKey", "mediaUrl", metadata
              ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);`,
              [
                generateCuid(),
                qId,
                item.id,
                item.id,
                item.text,
                false,
                leftOrder++,
                "LEFT",
                matchedRight,
                null,
                null,
              ]
            );
          }
        }

        // Right items
        if (q.matching?.rightItems) {
          let rightOrder = 1;
          for (const item of q.matching.rightItems) {
            const matchedLeft = rightPairMap.get(item.id) || null;
            await client.query(
              `INSERT INTO "Option" (
                id, "questionId", "key", label, text, "isCorrect", "order", "subGroup", "matchKey", "mediaUrl", metadata
              ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);`,
              [
                generateCuid(),
                qId,
                item.id,
                item.label || item.id,
                item.text,
                false,
                rightOrder++,
                "RIGHT",
                matchedLeft,
                null,
                null,
              ]
            );
          }
        }
      } else if (mappedType === "SEQUENCE") {
        const orderedIds = q.correctAnswer?.orderedItemIds || [];
        if (Array.isArray(q.items)) {
          let itemOrder = 1;
          for (const item of q.items) {
            const correctPos = orderedIds.indexOf(item.id) + 1;
            await client.query(
              `INSERT INTO "Option" (
                id, "questionId", "key", label, text, "isCorrect", "order", "subGroup", "matchKey", "mediaUrl", metadata
              ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);`,
              [
                generateCuid(),
                qId,
                item.id,
                item.label || item.id,
                item.text,
                false,
                itemOrder++,
                "SEQUENCE_ITEM",
                String(correctPos),
                null,
                JSON.stringify({ correctSequencePosition: correctPos }),
              ]
            );
          }
        }
      }
    }

    await client.query("COMMIT;");
    console.log(`Successfully imported all ${dataset.questions.length} questions into the database!`);
  } catch (error) {
    await client.query("ROLLBACK;");
    console.error("Import failed, rolled back:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

importDataset();
