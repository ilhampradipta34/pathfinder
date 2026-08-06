"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Roadmap } from "@/types/graph";
import { RoadmapGraph } from "@/components/roadmap-graph";
import { ErrorState } from "@/components/status";

// Client page for the visual, career-specific learning roadmap.
export default function RoadmapPage() {
  // The [careerId] segment selects the roadmap to retrieve.
  const { careerId } = useParams<{ careerId: string }>();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [error, setError] = useState("");

  // Fetch the graph data whenever the selected career changes.
  useEffect(() => {
    if (careerId)
      api<Roadmap>(`/api/roadmap/${careerId}`)
        .then(setRoadmap)
        .catch((e) => setError(e.message));
  }, [careerId]);
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      {error ? (
        <ErrorState message={error} />
      ) : !roadmap ? (
        <div className="h-120 animate-pulse rounded-2xl bg-slate-200" />
      ) : (
        <>
          <Link
            href={`/careers/${careerId}`}
            className="text-sm font-semibold text-blue-600"
          >
            ← Career overview
          </Link>
          <h1 className="mt-4 text-3xl font-bold">
            {roadmap.career.title} roadmap
          </h1>
          <p className="mt-2 text-slate-500">
            Follow the arrows from foundations to the role-specific skills.
          </p>
          {/* Renders interactive nodes and edges from the returned roadmap. */}
          <div className="mt-8">
            <RoadmapGraph roadmap={roadmap} />
          </div>
          {/* Project suggestions act as practical milestones for the roadmap. */}
          <section className="mt-10">
            <h2 className="text-xl font-bold">Project milestones</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roadmap.projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl bg-white p-4 ring-1 ring-slate-200"
                >
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{p.level}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
