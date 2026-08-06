import { NextResponse } from "next/server";
import { searchGraph } from "@/services/roadmap";

// GET /api/search?q=...: searches graph nodes matching the query string.
export async function GET(request: Request) {
  // Trim the optional query parameter and avoid a database call when it is empty.
  const q = new URL(request.url).searchParams.get("q")?.trim() || "";
  if (!q) return NextResponse.json([]);
  try {
    return NextResponse.json(await searchGraph(q));
  } catch (e) {
    // Return a consistent JSON error if the graph cannot be searched.
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Database error" },
      { status: 503 },
    );
  }
}
