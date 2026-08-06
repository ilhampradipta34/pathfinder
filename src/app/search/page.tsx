"use client";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { ErrorState, EmptyState } from "@/components/status";

// Normalised shape returned by the graph search endpoint.
type Result = {
  type: string;
  item: { id: string; name?: string; title?: string; description?: string };
};

// Client page that lets visitors search careers and skills in the graph.
export default function SearchPage() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Result[] | null>(null);
  const [error, setError] = useState("");

  // Submit the query to the API and keep the result list in local state.
  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    setError("");
    try {
      setItems(await api<Result[]>(`/api/search?q=${encodeURIComponent(q)}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed");
    }
  }
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-bold tracking-widest text-blue-600">
        GRAPH SEARCH
      </p>
      <h1 className="mt-3 text-4xl font-bold">Find your next connection.</h1>
      <form onSubmit={search} className="mt-8 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try React, Docker, or Backend..."
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 outline-none ring-blue-300 focus:ring"
        />
        <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white">
          Search
        </button>
      </form>
      <div className="mt-8">
        {error ? (
          <ErrorState message={error} />
        ) : items?.length === 0 ? (
          <EmptyState
            title="No connections found"
            detail="Try a broader skill or career term."
          />
        ) : (
          /* Send each result to its appropriate detail page based on node type. */
          items?.map(({ type, item }) => (
            <Link
              key={`${type}-${item.id}`}
              href={
                type === "Skill"
                  ? `/skills/${item.id}`
                  : type === "Career"
                    ? `/careers/${item.id}`
                    : "/search"
              }
              className="mb-3 block rounded-xl bg-white p-5 ring-1 ring-slate-200 hover:ring-blue-300"
            >
              <p className="text-xs font-bold text-blue-600">
                {type.toUpperCase()}
              </p>
              <p className="mt-1 font-bold">{item.name || item.title}</p>
              <p className="mt-1 text-sm text-slate-500">{item.description}</p>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}
