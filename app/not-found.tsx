import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="editorial-label text-champagne">404 · Page Not Found</p>
      <h1 className="editorial-display mt-4 text-5xl text-obsidian sm:text-6xl">
        Uncharted Silhouette
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
        The piece or editorial entry you are seeking is not in our current
        archive. Return to the flagship salon or browse the seasonal edit.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="editorial-label bg-obsidian px-7 py-4 text-ivory transition-colors hover:bg-charcoal"
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className="editorial-label border border-obsidian px-7 py-4 text-obsidian transition-colors hover:bg-offwhite"
        >
          Shop Collection
        </Link>
      </div>
    </div>
  );
}
