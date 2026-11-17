import { NextResponse } from "next/server";
import { Pool } from "pg";
import crypto from "crypto";
import { ensureReminderTables } from "@/lib/reminderDb";
import { createMailTransporter, generateReminderEmailHtml } from "@/lib/emailService";

export const dynamic = "force-dynamic";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Endpoint for sending daily 18:00 study reminders.
 * Conditions checked:
 * 1. Only experimental group students ("group" = 'EXPERIMENTAL').
 * 2. Student opted in for notifications ("emailNotification" = true).
 * 3. Within 7 days of registration ("createdAt" >= NOW() - INTERVAL '7 days').
 * 4. Has NOT completed the post-test (no Post-test in TestResult).
 * 5. Has NOT visited the platform today ("lastVisitDate" < CURRENT_DATE or is null).
 * 6. Has NOT already received an email today (checked via ReminderLog table).
 */
export async function GET(request: Request) {
  try {
    // Basic CRON security: if CRON_SECRET is defined, verify authorization header
    const authHeader = request.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    await ensureReminderTables();

    // 1. Fetch random quote from DB
    const quoteRes = await pool.query(
      `SELECT id, quote FROM "ReminderQuote" ORDER BY RANDOM() LIMIT 1;`
    );
    const quoteItem = quoteRes.rows[0] || {
      id: 1,
      quote: "Княгиня Ольга спалила Іскоростень, а в тебе досі не горить вогник! 🔥",
    };

    // 2. Query eligible students
    const eligibleStudentsQuery = `
      SELECT 
        s.id as "studentId",
        s.code,
        s."currentStreak",
        s."totalPoints",
        s."createdAt",
        s."lastVisitDate",
        u.name as "userName",
        u.email
      FROM "Student" s
      JOIN "User" u ON (s."userId" = u.id OR s.id = u.id)
      WHERE UPPER(s."group") = 'EXPERIMENTAL'
        AND COALESCE(s."emailNotification", true) = true
        AND s."createdAt" >= (NOW() - INTERVAL '7 days')
        AND (
          s."lastVisitDate" IS NULL 
          OR s."lastVisitDate"::date < CURRENT_DATE
        )
        AND NOT EXISTS (
          SELECT 1 FROM "TestResult" tr 
          WHERE tr."studentId" = s.id 
            AND UPPER(tr.type::text) = 'POST_TEST'
        )
        AND NOT EXISTS (
          SELECT 1 FROM "ReminderLog" rl 
          WHERE rl."studentId" = s.id 
            AND rl."sentDate" = CURRENT_DATE
        );
    `;

    const studentsRes = await pool.query(eligibleStudentsQuery);
    const students = studentsRes.rows;

    if (students.length === 0) {
      return NextResponse.json({
        ok: true,
        message: "No eligible students found for reminder at this time.",
        sentCount: 0,
      });
    }

    const transporter = createMailTransporter();
    if (!transporter) {
      return NextResponse.json({
        ok: false,
        message:
          "Nodemailer transporter is not configured. Please define SMTP_USER and SMTP_PASS in .env",
        eligibleCount: students.length,
      });
    }

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.BETTER_AUTH_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

    let sentCount = 0;
    const errors: Array<{ email: string; error: string }> = [];

    for (const student of students) {
      try {
        const html = generateReminderEmailHtml({
          toEmail: student.email,
          studentName: student.userName,
          studentCode: student.code,
          quote: quoteItem.quote,
          currentStreak: student.currentStreak || 0,
          userXP: student.totalPoints || 0,
          appUrl,
        });

        await transporter.sendMail({
          from: `"GameLearning Дослідження" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
          to: student.email,
          subject: `🔥 ${student.userName || "Учню"}, твій щоденний вогник чекає!`,
          html,
        });

        // Log sent reminder to DB
        await pool.query(
          `INSERT INTO "ReminderLog" (id, "studentId", "quoteId", "quoteText", "sentAt", "sentDate")
           VALUES ($1, $2, $3, $4, NOW(), CURRENT_DATE);`,
          [crypto.randomUUID(), student.studentId, quoteItem.id, quoteItem.quote]
        );

        sentCount++;
      } catch (err) {
        console.error(`Failed to send email to ${student.email}:`, err);
        errors.push({
          email: student.email,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }

    return NextResponse.json({
      ok: true,
      message: `Successfully processed reminders. Sent: ${sentCount}.`,
      sentCount,
      eligibleTotal: students.length,
      quoteUsed: quoteItem.quote,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Error in GET /api/cron/reminders:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
