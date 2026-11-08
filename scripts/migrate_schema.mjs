import "dotenv/config";
import pg from "pg";

const { Client } = pg;

async function runMigration() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();
  console.log("Connected to PostgreSQL database.");

  try {
    await client.query("BEGIN;");

    console.log("1. Adding missing columns to Question table...");
    await client.query(`
      ALTER TABLE "Question" 
      ADD COLUMN IF NOT EXISTS "externalId" TEXT,
      ADD COLUMN IF NOT EXISTS "sourceId" INTEGER,
      ADD COLUMN IF NOT EXISTS "stimulusType" TEXT,
      ADD COLUMN IF NOT EXISTS "stimulusText" TEXT,
      ADD COLUMN IF NOT EXISTS "stimulusInstruction" TEXT,
      ADD COLUMN IF NOT EXISTS "sourceUrl" TEXT;
    `);

    // Ensure externalId unique constraint and index
    await client.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'Question_externalId_key'
        ) THEN
          ALTER TABLE "Question" ADD CONSTRAINT "Question_externalId_key" UNIQUE ("externalId");
        END IF;
      END $$;
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS "Question_externalId_idx" ON "Question"("externalId");
    `);

    console.log("2. Adding missing columns to Option table...");
    await client.query(`
      ALTER TABLE "Option" 
      ADD COLUMN IF NOT EXISTS "key" TEXT,
      ADD COLUMN IF NOT EXISTS "label" TEXT;
    `);

    console.log("3. Creating QuestionMedia table if not exists...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS "QuestionMedia" (
        "id" TEXT PRIMARY KEY,
        "questionId" TEXT NOT NULL,
        "url" TEXT NOT NULL,
        "type" TEXT NOT NULL DEFAULT 'IMAGE',
        "alt" TEXT,
        "role" TEXT,
        "attribution" TEXT,
        "order" INTEGER NOT NULL DEFAULT 1,
        "sourceUrl" TEXT,
        "metadata" JSONB,
        CONSTRAINT "QuestionMedia_questionId_fkey" 
          FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE
      );
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS "QuestionMedia_questionId_idx" ON "QuestionMedia"("questionId");
    `);

    console.log("4. Ensuring cascade delete on Option -> Question...");
    // Check if Option foreign key has ON DELETE CASCADE
    await client.query(`
      DO $$
      DECLARE
        fk_name TEXT;
      BEGIN
        SELECT conname INTO fk_name 
        FROM pg_constraint 
        WHERE conrelid = '"Option"'::regclass 
          AND confrelid = '"Question"'::regclass;
        
        IF fk_name IS NOT NULL THEN
          EXECUTE 'ALTER TABLE "Option" DROP CONSTRAINT ' || quote_ident(fk_name);
        END IF;

        ALTER TABLE "Option" 
        ADD CONSTRAINT "Option_questionId_fkey" 
        FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE;
      END $$;
    `);

    await client.query("COMMIT;");
    console.log("Migration completed successfully!");
  } catch (error) {
    await client.query("ROLLBACK;");
    console.error("Migration failed, rolled back:", error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();
