import postgres from "@prisma/orm-postgres/runtime";
import type { Contract } from "../../generated/prisma/contract.d";
import contractJson from "../../generated/prisma/contract.json";

// Prisma 8 client singleton
const globalForDb = globalThis as unknown as {
  db: ReturnType<typeof postgres<Contract>> | undefined;
};

export const db =
  globalForDb.db ??
  postgres<Contract>({
    url: process.env.DATABASE_URL!,
    contractJson,
  });

if (process.env.NODE_ENV !== "production") globalForDb.db = db;
