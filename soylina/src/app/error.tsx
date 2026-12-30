"use client";

import { useEffect } from "react";
import Link from "next/link";
import es from "@/dictionaries/es.json";

const dict = es.errorPage;

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error boundary:", error);
  }, [error]);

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
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="btn btn-primary btn-sm px-5"
          >
            {dict.retryCta}
          </button>
          <Link href="/" className="btn btn-ghost btn-sm text-accent">
            {dict.homeCta}
          </Link>
          <Link href="/contratar" className="btn btn-ghost btn-sm text-accent">
            {dict.bookingCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
