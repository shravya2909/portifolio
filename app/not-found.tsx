import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-[var(--gutter)] text-center">
      <h1 className="font-serif text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-cream-dim">That page doesn&apos;t exist, or it moved.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-maroon-bright px-6 py-3 text-sm font-medium"
      >
        Back home
      </Link>
    </div>
  );
}
