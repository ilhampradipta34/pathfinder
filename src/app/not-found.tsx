import Link from "next/link";

// Fallback page shown by Next.js when a requested route cannot be found.
export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 text-center">
      <div>
        <p className="text-7xl font-bold text-blue-600">404</p>
        <h1 className="mt-4 text-2xl font-bold">
          This path hasn’t been mapped yet.
        </h1>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
