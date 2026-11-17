import nodemailer from "nodemailer";

export function createMailTransporter() {
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  // Видаляємо пробіли, якщо користувач скопіював пароль додатку Google як "xxxx xxxx xxxx xxxx"
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();

  if (!user || !pass) {
    return null;
  }

  // Якщо використовується Gmail — рекомендується явний сервіс 'gmail'
  const isGmail = host.includes("gmail") || user.endsWith("@gmail.com");

  return nodemailer.createTransport(
    isGmail
      ? {
          service: "gmail",
          auth: {
            user,
            pass,
          },
        }
      : {
          host,
          port,
          secure: port === 465,
          auth: {
            user,
            pass,
          },
        }
  );
}

interface ReminderEmailOptions {
  toEmail: string;
  studentName: string;
  studentCode: string;
  quote: string;
  currentStreak: number;
  userXP: number;
  appUrl: string;
}

export function generateReminderEmailHtml({
  studentName,
  studentCode,
  quote,
  currentStreak,
  userXP,
  appUrl,
}: ReminderEmailOptions): string {
  return `
<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GameLearning • Нагадування про щоденне навчання</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8FAFC; color: #0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F8FAFC; padding: 32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" max-width="580px" cellspacing="0" cellpadding="0" border="0" style="max-width: 580px; background-color: #FFFFFF; border-radius: 24px; border: 1px solid #E2E8F0; overflow: hidden; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #154D3F 0%, #0F382E 100%); padding: 32px 28px; text-align: center;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center">
                    <div style="display: inline-block; padding: 6px 16px; background-color: rgba(255, 255, 255, 0.15); border-radius: 9999px; margin-bottom: 12px;">
                      <span style="color: #6EE7B7; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
                        🔥 Дослідження гейміфікації • МАН
                      </span>
                    </div>
                    <h1 style="color: #FFFFFF; font-size: 22px; font-weight: 800; margin: 0 0 6px 0; letter-spacing: -0.02em;">
                      Твій щоденний вогник чекає!
                    </h1>
                    <p style="color: #D1FAE5; font-size: 13px; margin: 0; opacity: 0.9;">
                      Привіт, ${studentName || "учаснику"} (${studentCode})
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quote Stimulus Section -->
          <tr>
            <td style="padding: 28px 28px 20px 28px;">
              <div style="background-color: #FEF3C7; border: 1px solid #FDE68A; border-left: 4px solid #F59E0B; border-radius: 16px; padding: 18px 20px;">
                <p style="color: #92400E; font-size: 11px; font-weight: 700; text-transform: uppercase; margin: 0 0 6px 0; letter-spacing: 0.05em;">
                  Історичний мотиватор дня:
                </p>
                <p style="color: #78350F; font-size: 15px; font-weight: 700; line-height: 1.45; margin: 0; font-style: italic;">
                  "${quote}"
                </p>
              </div>
            </td>
          </tr>

          <!-- Progress Metrics Badges -->
          <tr>
            <td style="padding: 0 28px 24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="48%" style="background-color: #F1F5F9; border-radius: 16px; padding: 14px 16px; text-align: center; border: 1px solid #E2E8F0;">
                    <span style="font-size: 20px; display: block; margin-bottom: 2px;">🔥</span>
                    <span style="font-size: 18px; font-weight: 800; color: #D97706; display: block;">${currentStreak} дн.</span>
                    <span style="font-size: 11px; color: #64748B; font-weight: 600;">Поточний streak</span>
                  </td>
                  <td width="4%"></td>
                  <td width="48%" style="background-color: #F1F5F9; border-radius: 16px; padding: 14px 16px; text-align: center; border: 1px solid #E2E8F0;">
                    <span style="font-size: 20px; display: block; margin-bottom: 2px;">⚡</span>
                    <span style="font-size: 18px; font-weight: 800; color: #154D3F; display: block;">${userXP} XP</span>
                    <span style="font-size: 11px; color: #64748B; font-weight: 600;">Набрано досвіду</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding: 0 28px 28px 28px; text-align: center;">
              <p style="font-size: 13px; line-height: 1.6; color: #475569; margin: 0 0 24px 0;">
                Сьогодні ти ще не заходив на платформу. Розв'яжи лише <strong>5 коротких тестових завдань</strong>, щоб не втратити серію щоденного навчання та підготуватися до Post-тесту!
              </p>
              
              <!-- Call to Action Button -->
              <a href="${appUrl}/study?tab=tests" style="display: inline-block; background-color: #154D3F; color: #FFFFFF; font-size: 14px; font-weight: 700; text-decoration: none; padding: 14px 32px; border-radius: 14px; box-shadow: 0 4px 12px rgba(21, 77, 63, 0.25); transition: background-color 0.2s;">
                Продовжити навчання →
              </a>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="border-top: 1px solid #E2E8F0; padding: 20px 28px; background-color: #FAFAFA; text-align: center;">
              <p style="font-size: 11px; color: #94A3B8; margin: 0 0 6px 0; line-height: 1.5;">
                Ви отримали цей лист, оскільки зареєструвалися в навчальному додатку для наукового дослідження МАН та обрали отримання нагадувань.
              </p>
              <p style="font-size: 11px; color: #94A3B8; margin: 0;">
                Після завершення вихідного тесту (Post-test) надсилання нагадувань автоматично вимикається.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}
