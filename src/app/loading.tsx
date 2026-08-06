// Next.js renders this skeleton automatically while a route is loading.
export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
      {/* Placeholder cards preserve the page layout until data is ready. */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-52 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>
    </main>
  );
}
