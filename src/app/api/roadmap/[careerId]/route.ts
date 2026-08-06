import { NextResponse } from "next/server";
import { getRoadmap } from "@/services/roadmap";

// GET /api/roadmap/:careerId: returns nodes, edges, and projects for a roadmap.
export async function GET(
  _: Request,
  { params }: { params: Promise<{ careerId: string }> },
) {
  try {
    // Load the roadmap associated with the dynamic career ID in the URL.
    const roadmap = await getRoadmap((await params).careerId);
    return roadmap
      ? NextResponse.json(roadmap)
      : NextResponse.json({ error: "Roadmap not found" }, { status: 404 });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
