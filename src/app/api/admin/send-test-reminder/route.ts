import { NextResponse } from "next/server";
import { createMailTransporter, generateReminderEmailHtml } from "@/lib/emailService";
import { ensureReminderTables, REMINDER_QUOTES } from "@/lib/reminderDb";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const targetEmail = body.toEmail || process.env.SMTP_USER;

    if (!targetEmail) {
      return NextResponse.json(
        {
          ok: false,
          error: "Будь ласка, вкажіть email отримувача або задайте SMTP_USER у .env",
        },
        { status: 400 }
      );
    }

    await ensureReminderTables();

    const transporter = createMailTransporter();
    if (!transporter) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Nodemailer не налаштовано! Заповніть SMTP_USER та SMTP_PASS (пароль додатку Google) у файлі .env",
        },
        { status: 500 }
      );
    }

    // Pick random quote
    const randomQuote =
      REMINDER_QUOTES[Math.floor(Math.random() * REMINDER_QUOTES.length)];

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.BETTER_AUTH_URL ||
      "http://localhost:3000";

    const html = generateReminderEmailHtml({
      toEmail: targetEmail,
      studentName: body.studentName || "Тестовий Учень",
      studentCode: "SQ-TEST",
      quote: randomQuote,
      currentStreak: 3,
      userXP: 120,
      appUrl,
    });

    const info = await transporter.sendMail({
      from: `"GameLearning Дослідження" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: targetEmail,
      subject: `🔥 Твій щоденний вогник чекає! (Тестовий лист)`,
      html,
    });

    return NextResponse.json({
      ok: true,
      message: `Тестовий лист успішно надіслано на ${targetEmail}!`,
      quoteUsed: randomQuote,
      messageId: info.messageId,
    });
  } catch (err) {
    console.error("Error sending test reminder email:", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
