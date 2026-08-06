import { NextResponse } from "next/server";
import { getSkills } from "@/services/roadmap";

// GET /api/skills: returns all skill nodes for the skill library page.
export async function GET() {
  try {
    return NextResponse.json(await getSkills());
  } catch (e) {
    // Keep database failures as a JSON response the client can display.
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
