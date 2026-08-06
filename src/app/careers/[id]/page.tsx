"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Career, Technology } from "@/types/graph";
import { ErrorState } from "@/components/status";

// Client page for one career, including its related technologies.
export default function CareerDetail() {
  // The dynamic [id] segment determines which career the API should load.
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{
    career: Career;
    technologies: Technology[];
  } | null>(null);
  const [error, setError] = useState("");

  // Reload the career data when the URL changes to a different career ID.
  useEffect(() => {
    if (id)
      api<typeof data>(`/api/career/${id}`)
        .then(setData)
        .catch((e) => setError(e.message));
  }, [id]);

  // Keep loading and error UI separate from the completed career view.
  if (error)
    return (
      <main className="mx-auto max-w-4xl px-5 py-16">
        <ErrorState message={error} />
      </main>
    );
  if (!data)
    return (
      <main className="mx-auto max-w-4xl animate-pulse px-5 py-16">
        <div className="h-8 w-2/3 rounded bg-slate-200" />
        <div className="mt-5 h-32 rounded-2xl bg-slate-200" />
      </main>
    );
  return (
    <main className="mx-auto max-w-4xl px-5 py-16">
      <Link href="/careers" className="text-sm font-semibold text-blue-600">
        ← All careers
      </Link>
      <div className="mt-7 rounded-3xl bg-slate-900 p-8 text-white sm:p-12">
        <p className="text-xs font-bold tracking-widest text-blue-300">
          CAREER ROADMAP
        </p>
        <h1 className="mt-4 text-4xl font-bold">{data.career.title}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">
          {data.career.description}
        </p>
        <Link
          href={`/roadmap/${id}`}
          className="mt-8 inline-block rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400"
        >
          Open interactive roadmap →
        </Link>
      </div>
      {/* Technologies come from the graph relationships for this career. */}
      <section className="mt-10">
        <h2 className="text-xl font-bold">Technologies you’ll use</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {data.technologies.map((t) => (
            <span
              key={t.id}
              className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
            >
              {t.name}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
