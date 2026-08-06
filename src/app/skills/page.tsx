"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Skill } from "@/types/graph";
import { difficultyClass } from "@/lib/format";
import { ErrorState } from "@/components/status";

// Client page that loads and displays the complete skill library.
export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [error, setError] = useState("");

  // Fetch skills once when this route is mounted in the browser.
  useEffect(() => {
    api<Skill[]>("/api/skills")
      .then(setSkills)
      .catch((e) => setError(e.message));
  }, []);
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-bold tracking-widest text-blue-600">
        SKILL LIBRARY
      </p>
      <h1 className="mt-3 text-4xl font-bold">Learn the building blocks.</h1>
      <p className="mt-3 text-slate-500">
        Browse the connected skills behind modern engineering careers.
      </p>
      <div className="mt-10">
        {error ? (
          <ErrorState message={error} />
        ) : !skills.length ? (
          /* Show a skeleton grid while the initial request is pending. */
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((x) => (
              <div
                key={x}
                className="h-32 animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : (
          /* Each card links to the detail page for its individual skill. */
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <Link
                className="rounded-xl bg-white p-5 ring-1 ring-slate-200 hover:ring-blue-300"
                href={`/skills/${s.id}`}
                key={s.id}
              >
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${difficultyClass(s.difficulty)}`}
                >
                  {s.difficulty}
                </span>
                <h2 className="mt-4 font-bold">{s.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{s.description}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
