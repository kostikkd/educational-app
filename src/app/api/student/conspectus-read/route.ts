import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Pool } from "pg";
import { auth } from "@/lib/auth";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let studentId: string | null = null;
    let studentGroup = "CONTROL";

    // 1. Resolve student via session
    try {
      const session = await auth.api.getSession({
        headers: await headers(),
      });
      if (session?.user?.id) {
        const studentRes = await pool.query(
          `SELECT id, "group" FROM "Student" WHERE "userId" = $1 LIMIT 1;`,
          [session.user.id]
        );
        if (studentRes.rows.length > 0) {
          studentId = studentRes.rows[0].id;
          studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
        }
      }
    } catch {
      // ignore session error
    }

    // Fallback from body if needed
    if (!studentId) {
      try {
        const body = await request.json();
        if (body.studentId) {
          const studentRes = await pool.query(
            `SELECT id, "group" FROM "Student" WHERE id = $1 LIMIT 1;`,
            [body.studentId]
          );
          if (studentRes.rows.length > 0) {
            studentId = studentRes.rows[0].id;
            studentGroup = (studentRes.rows[0].group || "CONTROL").toUpperCase();
          }
        }
      } catch {
        // ignore body parse error
      }
    }

    if (!studentId) {
      return NextResponse.json(
        { ok: false, error: "Користувача не ідентифіковано" },
        { status: 401 }
      );
    }

    // 2. Mark conspectus as read in DB
    await pool.query(
      `UPDATE "Student" SET "conspectusRead" = true WHERE id = $1;`,
      [studentId]
    );

    // 3. Count completed practice questions
    const practiceRes = await pool.query(
      `SELECT COUNT(DISTINCT "questionId") as count FROM "QuizAttempt" WHERE "studentId" = $1;`,
      [studentId]
    );
    const practiceCount = Number(practiceRes.rows[0]?.count || 0);

    // 4. Check manual unlock
    const stRes = await pool.query(
      `SELECT "isPostTestUnlocked" FROM "Student" WHERE id = $1;`,
      [studentId]
    );
    const manualUnlock = Boolean(stRes.rows[0]?.isPostTestUnlocked);

    const isExperimental = studentGroup === "EXPERIMENTAL";
    // Науковий норматив: 60 розв'язаних завдань у тренажері перед Post-test
    const practiceRequired = isExperimental ? 60 : 0;

    const isPostTestUnlocked = manualUnlock || (
      isExperimental
        ? practiceCount >= practiceRequired
        : true // Control group only needs conspectus confirmation
    );

    return NextResponse.json({
      ok: true,
      conspectusRead: true,
      practiceCount,
      practiceRequired,
      isPostTestUnlocked,
      isExperimental,
    });
  } catch (error) {
    console.error("Error in POST /api/student/conspectus-read:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Internal error" },
      { status: 500 }
    );
  }
}
