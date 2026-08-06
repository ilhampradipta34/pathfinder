import Link from "next/link";

// Career labels displayed as quick links in the home-page hero.
const paths = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "DevOps Engineer",
];

// Landing page that introduces Pathfinder and directs visitors to core areas.
export default function Home() {
  return (
    <main className="mesh overflow-hidden">
      <section className="grid-pattern mx-auto min-h-[600px] max-w-6xl px-5 pb-20 pt-24 text-center">
        <p className="mx-auto w-fit rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-blue-700">
          YOUR CAREER, CONNECTED
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl">
          Build your next skill,
          <br />
          <span className="text-blue-600">with purpose.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600">
          Follow graph-powered learning paths from fundamentals to the software
          career you want.
        </p>
        <div className="mt-9 flex justify-center gap-3">
          <Link
            href="/careers"
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Explore careers →
          </Link>
          <Link
            href="/skills"
            className="rounded-xl bg-white px-5 py-3 font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            Browse skills
          </Link>
        </div>
        {/* A compact preview of the career paths available in the app. */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {paths.map((path, i) => (
            <Link
              href="/careers"
              key={path}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xl">{["◈", "⌘", "◉", "△"][i]}</span>
              <p className="mt-5 text-sm font-semibold">{path}</p>
              <p className="mt-1 text-xs text-slate-500">View roadmap</p>
            </Link>
          ))}
        </div>
      </section>
      {/* Explains the main value propositions of the learning-path product. */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:grid-cols-3">
        {[
          [
            "Graph-native",
            "See how skills, projects, technologies and roles interconnect.",
          ],
          [
            "Structured paths",
            "Move from prerequisite to prerequisite with zero guesswork.",
          ],
          [
            "Build by doing",
            "Attach every capability to real-world project ideas.",
          ],
        ].map(([title, copy], i) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100"
          >
            <span className="text-blue-600">0{i + 1}</span>
            <h2 className="mt-5 text-lg font-bold">{title}</h2>
            <p className="mt-2 leading-7 text-slate-500">{copy}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
