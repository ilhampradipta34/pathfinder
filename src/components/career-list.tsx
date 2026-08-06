"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Career } from "@/types/graph";
import { ErrorState } from "@/components/status";
export function CareerList() {
  const [data, setData] = useState<Career[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Career[]>("/api/careers")
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);
  if (error) return <ErrorState message={error} />;
  if (!data.length)
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((x) => (
          <div
            key={x}
            className="h-48 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>
    );
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {data.map((c) => (
        <Link
          href={`/careers/${c.id}`}
          key={c.id}
          className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <p className="text-xs font-bold tracking-widest text-blue-600">
            CAREER PATH
          </p>
          <h2 className="mt-4 text-xl font-bold group-hover:text-blue-600">
            {c.title}
          </h2>
          <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
            {c.description}
          </p>
          <div className="mt-6 flex gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>{c.skillCount} skills</span>
            <span>{c.projectCount} projects</span>
            <span className="ml-auto font-semibold text-blue-600">
              Explore →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
