import { NextResponse } from "next/server";
import { getSkill, getSkillConnections } from "@/services/roadmap";

// GET /api/skill/:id: returns one skill and its connected graph nodes.
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    // Route params are asynchronous in this Next.js route handler signature.
    const id = (await params).id;
    const skill = await getSkill(id);
    if (!skill)
      return NextResponse.json({ error: "Skill not found" }, { status: 404 });
    // The service returns multiple values; this endpoint exposes its connections.
    const [connections] = await getSkillConnections(id);
    return NextResponse.json({ ...skill, connections });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
