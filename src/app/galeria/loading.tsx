import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { NavbarSkeleton } from "@/components/layout/NavbarSkeleton";

export default function GaleriaLoading() {
  const dict = getDictionary(DEFAULT_LOCALE).loading;

  return (
    <div
      className="flex min-h-screen flex-col"
      role="status"
      aria-busy="true"
      aria-label={dict.pageAria}
    >
      <span className="sr-only">{dict.pageAria}</span>
      <NavbarSkeleton />

      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <div className="h-3 w-28 animate-pulse rounded bg-base-200" />
              <div className="h-11 w-44 animate-pulse rounded-lg bg-base-200" />
            </div>
            <div className="h-9 w-36 animate-pulse rounded-lg bg-base-200" />
          </div>

          {/* Section tabs + filter tabs skeleton */}
          <div className="space-y-6">
            <div className="flex gap-8 border-b border-base-content/15 pb-3">
              <div className="h-6 w-28 animate-pulse rounded bg-base-200" />
              <div className="h-6 w-40 animate-pulse rounded bg-base-200/60" />
            </div>
            <div className="flex flex-wrap gap-6 border-b border-base-content/10 pb-2.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-4 w-20 animate-pulse rounded bg-base-200/70"
                />
              ))}
            </div>
          </div>

          {/* Photo grid skeleton */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] w-full animate-pulse rounded-xl bg-base-200/80"
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
