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
    },
  },
});
