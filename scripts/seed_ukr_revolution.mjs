import "dotenv/config";
import fs from "node:fs";
import { Pool } from "pg";

function mapFormatToQuestionType(format) {
  switch (format) {
    case "single_choice":
      return {
        type: "SINGLE_CHOICE",
        mediaType: null,
        instruction: "Оберіть один правильний варіант відповіді.",
      };
    case "sequence":
      return {
        type: "SEQUENCE",
        mediaType: null,
        instruction: "Встановіть правильну хронологічну або логічну послідовність подій.",
      };
    case "matching":
      return {
        type: "MATCHING",
        mediaType: null,
        instruction: "Встановіть відповідність (логічні пари) між елементами.",
      };
    case "multiple_select":
      return {
        type: "MULTIPLE_CHOICE",
        mediaType: null,
        instruction: "Виберіть декілька правильних відповідей серед запропонованих.",
      };
    case "number_selection":
      return {
        type: "NUMBER_COMBINATION",
        mediaType: null,
        instruction: "Оберіть комбінацію цифр, що відповідають правильним варіантам.",
      };
    case "map_choice":
      return {
        type: "IMAGE_BASED",
        mediaType: "MAP",
        instruction: "Проаналізуйте картосхему та оберіть правильну відповідь.",
      };
    case "map_analysis":
      return {
        type: "IMAGE_BASED",
        mediaType: "MAP",
        instruction: "Проаналізуйте історичну карту та виконайте завдання.",
      };
    case "image_choice":
      return {
        type: "IMAGE_BASED",
        mediaType: "IMAGE",
        instruction: "Розгляньте візуальне джерело (зображення/фото) та вкажіть відповідь.",
      };
    case "image_or_source_analysis":
      return {
        type: "SOURCE_ANALYSIS",
        mediaType: "IMAGE",
        instruction: "Проаналізуйте візуальне або текстове історичне джерело.",
      };
    case "source_analysis":
      return {
        type: "SOURCE_ANALYSIS",
        mediaType: null,
        instruction: "Уважно прочитайте уривок з історичного джерела та дайте відповідь.",
      };
    default:
      return {
        type: "SINGLE_CHOICE",
        mediaType: null,
        instruction: "Оберіть правильну відповідь.",
      };
  }
}

async function seed() {
  const filePath = "/Users/kostiadonchenko/Downloads/ukr_revolution_108_answer_key.json";
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const rawJson = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(rawJson);

  console.log(`Loaded dataset: "${data.metadata.title}" (${data.questions.length} questions).`);

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  const client = await pool.connect();

  try {
    await client.query("BEGIN;");

    // 1. Create or retrieve Topic
    const topicTitle = "Початок Української революції (1917–1921 рр.)";
    const topicDesc =
      "Тематичний блок підготовки до ЗНО/НМТ з історії України: ключові події, універсали УЦР, діячі, документи та картосхеми.";

    let topicId;
    const existingTopic = await client.query(
      `SELECT id FROM "Topic" WHERE title = $1 LIMIT 1;`,
      [topicTitle]
    );

    if (existingTopic.rows.length > 0) {
      topicId = existingTopic.rows[0].id;
      console.log(`Using existing Topic ID: ${topicId}`);
    } else {
      const topicRes = await client.query(
        `INSERT INTO "Topic" (id, title, description, "order")
         VALUES (gen_random_uuid()::text, $1, $2, 1)
         RETURNING id;`,
        [topicTitle, topicDesc]
      );
      topicId = topicRes.rows[0].id;
      console.log(`Created Topic ID: ${topicId}`);
    }

    // 2. Clear old questions for this topic if needed to avoid duplicate clutter
    const deleteOld = await client.query(
      `DELETE FROM "Question" WHERE "topicId" = $1 RETURNING id;`,
      [topicId]
    );
    console.log(`Cleared ${deleteOld.rowCount} previous questions for this topic.`);

    let insertedQuestions = 0;
    let insertedOptions = 0;

    for (const q of data.questions) {
      const { type, mediaType, instruction } = mapFormatToQuestionType(q.format);

      const questionText =
        q.question_text?.trim() ||
        `Завдання №${q.number}. Початок Української революції (ЗНО/НМТ)`;

      const points = q.format === "matching" ? 4 : q.format === "sequence" ? 3 : 1;

      const metadataObj = {
        sourceNumber: q.number,
        sourcePage: q.source_reference?.page,
        sourcePosition: q.source_reference?.position,
        rawFormat: q.format,
        visualRequired: Boolean(q.visual_required),
      };

      const qRes = await client.query(
        `INSERT INTO "Question" (
          id,
          "topicId",
          type,
          text,
          instruction,
          "mediaUrl",
          "mediaType",
          "sourceText",
          "sourceAuthor",
          "correctAnswers",
          metadata,
          explanation,
          difficulty,
          points,
          "order",
          "isTestItem"
        ) VALUES (
          gen_random_uuid()::text,
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15
        ) RETURNING id;`,
        [
          topicId,
          type,
          questionText,
          instruction,
          q.visual_required ? q.source_reference?.page : null,
          mediaType,
          q.format.includes("source") ? q.explanation : null,
          "Освіта.ua / ЗНО з історії України",
          JSON.stringify(q.correct_answer),
          JSON.stringify(metadataObj),
          q.explanation,
          "MEDIUM",
          points,
          q.number,
          false,
        ]
      );

      const questionId = qRes.rows[0].id;
      insertedQuestions++;

      // 3. Create options
      if (
        q.format === "single_choice" ||
        q.format === "image_choice" ||
        q.format === "map_choice" ||
        q.format === "map_analysis" ||
        q.format === "source_analysis" ||
        q.format === "image_or_source_analysis"
      ) {
        const letters = ["А", "Б", "В", "Г"];
        const correctOpt = q.correct_answer?.option;

        for (let i = 0; i < letters.length; i++) {
          const l = letters[i];
          const isCorrect = l === correctOpt;
          await client.query(
            `INSERT INTO "Option" (id, "questionId", text, "isCorrect", "order", "matchKey")
             VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5);`,
            [questionId, `Варіант ${l}`, isCorrect, i + 1, l]
          );
          insertedOptions++;
        }
      } else if (q.format === "matching") {
        const matches = q.correct_answer?.matches || {};
        for (const [leftKey, rightKey] of Object.entries(matches)) {
          // Left item
          await client.query(
            `INSERT INTO "Option" (id, "questionId", text, "isCorrect", "order", "subGroup", "matchKey")
             VALUES (gen_random_uuid()::text, $1, $2, false, $3, $4, $5);`,
            [questionId, `Елемент ${leftKey}`, parseInt(leftKey, 10), "LEFT", leftKey]
          );
          // Right item
          await client.query(
            `INSERT INTO "Option" (id, "questionId", text, "isCorrect", "order", "subGroup", "matchKey")
             VALUES (gen_random_uuid()::text, $1, $2, true, $3, $4, $5);`,
            [questionId, `Відповідник ${rightKey}`, parseInt(leftKey, 10), "RIGHT", rightKey]
          );
          insertedOptions += 2;
        }
      } else if (q.format === "sequence") {
        const orderArr = q.correct_answer?.order || ["А", "Б", "В", "Г"];
        for (let i = 0; i < orderArr.length; i++) {
          const letter = orderArr[i];
          await client.query(
            `INSERT INTO "Option" (id, "questionId", text, "isCorrect", "order", "matchKey")
             VALUES (gen_random_uuid()::text, $1, $2, true, $3, $4);`,
            [questionId, `Подія ${letter}`, i + 1, letter]
          );
          insertedOptions++;
        }
      } else if (q.format === "multiple_select" || q.format === "number_selection") {
        const numbers = q.correct_answer?.selected_numbers || q.correct_answer?.numbers || [];
        const correctSet = new Set(numbers.map(String));
        for (let i = 1; i <= 7; i++) {
          const isCorrect = correctSet.has(String(i));
          await client.query(
            `INSERT INTO "Option" (id, "questionId", text, "isCorrect", "order", "matchKey")
             VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5);`,
            [questionId, `Твердження ${i}`, isCorrect, i, String(i)]
          );
          insertedOptions++;
        }
      }
    }

    await client.query("COMMIT;");
    console.log(`✅ Successfully pushed to PostgreSQL database!`);
    console.log(`- Questions inserted: ${insertedQuestions}`);
    console.log(`- Options inserted: ${insertedOptions}`);
    console.log(`- Topic: "${topicTitle}"`);
  } catch (error) {
    await client.query("ROLLBACK;");
    console.error("❌ Seed error, transaction rolled back:", error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
