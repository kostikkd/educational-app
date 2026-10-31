import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Query users joined with Student table
    const query = `
      SELECT 
        COALESCE(s.id, u.id) as id,
        u.name,
        COALESCE(s.code, u.code) as code,
        LOWER(COALESCE(s."group", u."group", 'experimental')) as group,
        COALESCE(s.grade, u.grade, '11-А') as grade,
        COALESCE(s."totalPoints", 0) as xp,
        COALESCE(s."currentStreak", 0) as streak_days,
        u."createdAt" as created_at
      FROM "user" u
      LEFT JOIN "Student" s ON s."userId" = u.id
      ORDER BY u."createdAt" DESC;
    `;

    const res = await pool.query(query);

    const students = res.rows.map((row) => {
      const isExp = row.group === "experimental";
      const createdDate = row.created_at ? new Date(row.created_at) : new Date();

      return {
        id: row.id,
        name: row.name || "Учень",
        code: row.code || `SQ-${row.id.slice(0, 4)}`,
        group: isExp ? "experimental" : "control",
        grade: row.grade || "11-А",
        preTestScore: null,
        postTestScore: null,
        delta: null,
        xp: row.xp || 0,
        streakDays: row.streak_days || 0,
        status: "Зареєстровано",
        lastActive: createdDate.toLocaleDateString("uk-UA", {
          day: "2-digit",
          month: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
    });

    return NextResponse.json({ ok: true, students });
  } catch (error: unknown) {
    console.error("Failed to fetch admin students:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Database query failed" },
      { status: 500 }
    );
  }
}
