import { CareerList } from "@/components/career-list";

// Server-rendered page that provides the heading around the career list.
export default function CareersPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-sm font-bold tracking-widest text-blue-600">
        EXPLORE PATHS
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        Choose your destination.
      </h1>
      <p className="mt-3 max-w-2xl text-slate-500">
        Each path maps the concepts, tools, and projects that help you become
        job-ready.
      </p>
      {/* The client component fetches and displays the available careers. */}
      <div className="mt-10">
        <CareerList />
      </div>
    </main>
  );
}
