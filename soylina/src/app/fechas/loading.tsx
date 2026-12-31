import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { NavbarSkeleton } from "@/components/layout/NavbarSkeleton";

export default function FechasLoading() {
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
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="h-3 w-20 animate-pulse rounded bg-base-200" />
            <div className="h-11 w-72 animate-pulse rounded-lg bg-base-200" />
          </div>

          {/* Countdown + featured event skeleton */}
          <div className="space-y-8">
            <div className="flex min-h-[96px] flex-col justify-between gap-4 border-y border-base-content/10 py-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <div className="h-3 w-28 animate-pulse rounded bg-base-200" />
                <div className="h-6 w-64 animate-pulse rounded bg-base-200" />
              </div>
              <div className="flex gap-5">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-12 w-12 animate-pulse rounded-lg bg-base-200/80"
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-base-content/10 bg-base-200/30 p-5 md:grid-cols-12">
              <div className="aspect-[16/10] w-full animate-pulse rounded-xl bg-base-200 md:col-span-5" />
              <div className="space-y-3 md:col-span-7">
                <div className="h-3.5 w-48 animate-pulse rounded bg-base-200" />
                <div className="h-8 w-72 animate-pulse rounded bg-base-200" />
                <div className="h-4 w-56 animate-pulse rounded bg-base-200/70" />
              </div>
            </div>
          </div>

          {/* Trajectory map skeleton */}
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <div className="h-3 w-32 animate-pulse rounded bg-base-200" />
              <div className="h-9 w-64 animate-pulse rounded-lg bg-base-200" />
              <div className="h-4 w-full max-w-lg animate-pulse rounded bg-base-200/70" />
            </div>
            <div className="h-9 w-full animate-pulse rounded-lg bg-base-200/60" />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="h-[420px] w-full animate-pulse rounded-2xl border border-base-content/10 bg-base-200/60 sm:h-[480px] lg:col-span-8" />
              <div className="h-[420px] w-full animate-pulse rounded-2xl border border-base-content/10 bg-base-200/50 sm:h-[480px] lg:col-span-4" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
