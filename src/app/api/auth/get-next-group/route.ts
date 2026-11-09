import { NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const countRes = await pool.query(`
      SELECT 
        COUNT(*) FILTER (WHERE UPPER("group") = 'EXPERIMENTAL') as exp_count,
        COUNT(*) FILTER (WHERE UPPER("group") = 'CONTROL') as ctrl_count
      FROM "Student";
    `);
    const expCount = parseInt(countRes.rows[0]?.exp_count || "0", 10);
    const ctrlCount = parseInt(countRes.rows[0]?.ctrl_count || "0", 10);

    // Balance logic: assign to group with fewer members
    let nextGroup: "experimental" | "control" = "experimental";
    if (ctrlCount < expCount) {
      nextGroup = "control";
    } else if (expCount < ctrlCount) {
      nextGroup = "experimental";
    } else {
      nextGroup = "experimental";
    }

    return NextResponse.json({
      ok: true,
      nextGroup,
      counts: {
        experimental: expCount,
        control: ctrlCount,
      },
    });
  } catch (err: unknown) {
    console.error("Error in get-next-group:", err);
    return NextResponse.json(
      { ok: false, nextGroup: "experimental", error: "Could not query group counts" },
      { status: 500 }
    );
  }
}
