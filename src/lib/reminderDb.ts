import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const REMINDER_QUOTES = [
  "Княгиня Ольга спалила Іскоростень, а в тебе досі не горить вогник! 🔥",
  "Козаки без шабель у бій не йшли, а ти без знань на НМТ зібрався?",
  "Ярослав Мудрий збирав бібліотеки, а ти навіть одне завдання не відкрив!",
  "Богдан Хмельницький підняв повстання, а ти не можеш піднятися з дивана й пройти тест?",
  "Наполеон перейшов Альпи, а ти не можеш перейти до наступного питання?",
  "Київська Русь розвивалася століттями, а твій streak не протримався й трьох днів!",
  "Хмельницький укладав союзи, а ти досі не уклав угоду зі своїм підручником?",
  "Українські козаки не боялися турецького флоту, а ти боїшся п'яти тестових завдань?",
  "Гетьмани боролися за незалежність, а ти борешся з бажанням зайти на сайт?",
  "Поки ти відпочиваєш, історія твориться. А твої бали — ні!",
  "У 1991 році Україна здобула незалежність. А коли ти здобудеш незалежність від прокрастинації?",
  "Історію творять переможці. Не дай своєму streak стати історією! 🔥",
];

let tablesInitialized = false;

export async function ensureReminderTables() {
  if (tablesInitialized) return;

  try {
    // 1. Alter Student table to add emailNotification flag if missing
    await pool.query(`
      ALTER TABLE "Student" 
      ADD COLUMN IF NOT EXISTS "emailNotification" BOOLEAN DEFAULT true;
    `);

    // 2. Reminder Quotes table (stored in DB)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "ReminderQuote" (
        id SERIAL PRIMARY KEY,
        quote TEXT UNIQUE NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // 3. Log of sent reminders to avoid sending twice in the same day
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "ReminderLog" (
        id TEXT PRIMARY KEY,
        "studentId" TEXT NOT NULL,
        "quoteId" INT,
        "quoteText" TEXT NOT NULL,
        "sentAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        "sentDate" DATE DEFAULT CURRENT_DATE
      );
      CREATE INDEX IF NOT EXISTS "idx_reminder_log_student_date" ON "ReminderLog"("studentId", "sentDate");
    `);

    // 4. Seed reminder quotes into DB if empty
    for (const q of REMINDER_QUOTES) {
      await pool.query(
        `INSERT INTO "ReminderQuote" (quote) VALUES ($1) ON CONFLICT (quote) DO NOTHING;`,
        [q]
      );
    }

    tablesInitialized = true;
  } catch (err) {
    console.error("Failed to initialize reminder tables:", err);
  }
}
