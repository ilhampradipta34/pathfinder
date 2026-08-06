"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Skill } from "@/types/graph";
import { difficultyClass } from "@/lib/format";
import { ErrorState } from "@/components/status";

// Client page that shows the information for one skill selected by URL ID.
export default function SkillDetail() {
  // Read the dynamic [id] value from the current route.
  const { id } = useParams<{ id: string }>();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [error, setError] = useState("");

  // Request new data whenever the visitor navigates to another skill ID.
  useEffect(() => {
    if (id)
      api<Skill>(`/api/skill/${id}`)
        .then(setSkill)
        .catch((e) => setError(e.message));
  }, [id]);
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      {error ? (
        <ErrorState message={error} />
      ) : !skill ? (
        /* Visual placeholder displayed until the API returns the skill. */
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
      ) : (
        <>
          <Link href="/skills" className="text-sm font-semibold text-blue-600">
            ← Skill library
          </Link>
          <article className="mt-7 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${difficultyClass(skill.difficulty)}`}
            >
              {skill.difficulty}
            </span>
            <h1 className="mt-5 text-4xl font-bold">{skill.name}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {skill.description}
            </p>
            <p className="mt-8 border-t border-slate-100 pt-5 text-sm text-slate-500">
              This skill is part of the connected Pathfinder graph. Explore
              careers to see where it leads.
            </p>
          </article>
        </>
      )}
    </main>
  );
}
