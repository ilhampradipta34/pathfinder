import { NextResponse } from "next/server";
import { getCareers } from "@/services/roadmap";

// GET /api/careers: returns all career nodes from the graph database.
export async function GET() {
  try {
    return NextResponse.json(await getCareers());
  } catch (e) {
    // A 503 signals that the backing database is currently unavailable.
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
