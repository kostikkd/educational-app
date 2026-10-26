import { betterAuth } from "better-auth";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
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
