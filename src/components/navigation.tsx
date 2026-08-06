import Link from "next/link";
export function Navigation() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-slate-900"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
            ↗
          </span>{" "}
          Pathfinder
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-600 sm:gap-6">
          <Link href="/careers" className="hover:text-blue-600">
            Careers
          </Link>
          <Link href="/skills" className="hover:text-blue-600">
            Skills
          </Link>
          <Link
            href="/search"
            className="rounded-full bg-slate-100 px-3 py-1.5 hover:bg-blue-50 hover:text-blue-600"
          >
            Search
          </Link>
        </div>
      </nav>
    </header>
  );
}
