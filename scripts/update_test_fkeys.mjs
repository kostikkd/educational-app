import "dotenv/config";
import pg from "pg";

const { Client } = pg;

async function run() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();

  await client.query(`
    DO $$
    DECLARE
      fk_name TEXT;
    BEGIN
      SELECT conname INTO fk_name 
      FROM pg_constraint 
      WHERE conrelid = '"TestResult"'::regclass 
        AND confrelid = '"Student"'::regclass;
      
      IF fk_name IS NOT NULL THEN
        EXECUTE 'ALTER TABLE "TestResult" DROP CONSTRAINT ' || quote_ident(fk_name);
      END IF;

      ALTER TABLE "TestResult" 
      ADD CONSTRAINT "TestResult_studentId_fkey" 
      FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE;
    END $$;
  `);

  await client.query(`
    DO $$
    DECLARE
      fk_name TEXT;
    BEGIN
      SELECT conname INTO fk_name 
      FROM pg_constraint 
      WHERE conrelid = '"TestAnswer"'::regclass 
        AND confrelid = '"TestResult"'::regclass;
      
      IF fk_name IS NOT NULL THEN
        EXECUTE 'ALTER TABLE "TestAnswer" DROP CONSTRAINT ' || quote_ident(fk_name);
      END IF;

      ALTER TABLE "TestAnswer" 
      ADD CONSTRAINT "TestAnswer_testResultId_fkey" 
      FOREIGN KEY ("testResultId") REFERENCES "TestResult"("id") ON DELETE CASCADE;
    END $$;
  `);

  // Clean up any test records
  await client.query(`DELETE FROM "TestResult" WHERE "studentId" LIKE 'test-%'`);
  await client.query(`DELETE FROM "Student" WHERE id LIKE 'test-%'`);
  await client.query(`DELETE FROM "user" WHERE id LIKE 'test-%'`);

  console.log("Updated TestResult and TestAnswer foreign keys with CASCADE delete!");
  await client.end();
}

run();
