import { betterAuth } from "better-auth";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

function sanitizeUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

const serverBaseUrl =
  sanitizeUrl(process.env.BETTER_AUTH_URL) ||
  sanitizeUrl(process.env.NEXT_PUBLIC_BETTER_AUTH_URL) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: serverBaseUrl,
  trustedOrigins: [
    "http://localhost:3000",
    serverBaseUrl,
    process.env.BETTER_AUTH_URL ? sanitizeUrl(process.env.BETTER_AUTH_URL) : undefined,
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ? sanitizeUrl(process.env.NEXT_PUBLIC_BETTER_AUTH_URL) : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    "https://educational-app-sand.vercel.app",
  ].filter(Boolean) as string[],
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "student",
        input: true,
      },
      grade: {
        type: "string",
        defaultValue: "11-А",
        input: true,
      },
      group: {
        type: "string",
        defaultValue: "experimental",
        input: true,
      },
      code: {
        type: "string",
        required: false,
        input: true,
      },
      emailNotification: {
        type: "boolean",
        required: false,
        defaultValue: true,
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          try {
            // Balanced group distribution: calculate current student counts in each group
            // and assign the group that currently has fewer participants
            const countRes = await pool.query(`
              SELECT 
                COUNT(*) FILTER (WHERE UPPER("group") = 'EXPERIMENTAL') as exp_count,
                COUNT(*) FILTER (WHERE UPPER("group") = 'CONTROL') as ctrl_count
              FROM "Student";
            `);
            const expCount = parseInt(countRes.rows[0]?.exp_count || "0", 10);
            const ctrlCount = parseInt(countRes.rows[0]?.ctrl_count || "0", 10);

            // If control has fewer or equal students, assign control, else experimental
            // (or if experimental has fewer, assign experimental)
            let balancedGroup = "experimental";
            if (ctrlCount < expCount) {
              balancedGroup = "control";
            } else if (expCount < ctrlCount) {
              balancedGroup = "experimental";
            } else {
              // Exactly equal count: default to experimental (or alternate)
              balancedGroup = "experimental";
            }

            return {
              data: {
                ...user,
                group: balancedGroup,
              },
            };
          } catch (err) {
            console.error("Error determining balanced group in user.create.before:", err);
            return {
              data: user,
            };
          }
        },
        after: async (user) => {
          try {
            const u = user as unknown as {
              id: string;
              code?: string;
              grade?: string;
              group?: string;
              emailNotification?: boolean;
            };
            const code = u.code || `SQ-${Math.floor(100 + Math.random() * 900)}`;
            const grade = u.grade || "11-А";
            const group = (u.group || "experimental").toUpperCase();
            const emailNotification = u.emailNotification !== undefined ? Boolean(u.emailNotification) : true;

            await pool.query(
              'INSERT INTO "Student" (id, "userId", code, grade, "group", "totalPoints", level, "currentStreak", "bestStreak", "emailNotification", "createdAt") ' +
              'VALUES ($1, $2, $3, $4, $5, 0, 1, 0, 0, $6, NOW()) ' +
              'ON CONFLICT (code) DO UPDATE SET "userId" = $2, grade = $4, "group" = $5, "emailNotification" = $6;',
              [u.id, u.id, code, grade, group, emailNotification]
            );
          } catch (err) {
            console.error("Error creating associated Student entry:", err);
          }
        },
      },
    },
  },
});
