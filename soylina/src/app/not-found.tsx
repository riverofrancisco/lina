import Link from "next/link";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";

export default function NotFound() {
  const dict = getDictionary(DEFAULT_LOCALE).notFound;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md space-y-5">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-secondary">
          {dict.code}
        </p>
        <h1 className="font-display text-4xl font-medium text-accent">
          {dict.title}
        </h1>
        <p className="text-sm text-base-content/70">{dict.description}</p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/" className="btn btn-ghost btn-sm text-accent">
            {dict.homeCta}
          </Link>
          <Link href="/contratar" className="btn btn-primary btn-sm px-5">
            {dict.bookingCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
