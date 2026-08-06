import { NextResponse } from "next/server";
import { getCareer, getCareerTechnologies } from "@/services/roadmap";

// GET /api/career/:id: returns a career along with technologies it uses.
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    // Resolve the dynamic route segment before querying the graph.
    const { id } = await params;
    const career = await getCareer(id);
    if (!career)
      return NextResponse.json({ error: "Career not found" }, { status: 404 });
    // Combine related data into the shape consumed by the career detail page.
    return NextResponse.json({
      career,
      technologies: await getCareerTechnologies(id),
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
