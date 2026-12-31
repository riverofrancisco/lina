import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { NavbarSkeleton } from "@/components/layout/NavbarSkeleton";

export default function ContratarLoading() {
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

      <main className="flex-1 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-3">
                <div className="h-3 w-28 animate-pulse rounded bg-base-200" />
                <div className="h-10 w-full max-w-xs animate-pulse rounded-lg bg-base-200" />
                <div className="space-y-2 pt-1">
                  <div className="h-4 w-full animate-pulse rounded bg-base-200/70" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-base-200/70" />
                </div>
              </div>

              <div className="space-y-3 border-t border-base-content/10 pt-6">
                <div className="h-4 w-44 animate-pulse rounded bg-base-200/70" />
                <div className="h-4 w-52 animate-pulse rounded bg-base-200/70" />
              </div>

              <div className="space-y-4 border-t border-base-content/10 pt-6">
                <div className="h-3 w-36 animate-pulse rounded bg-base-200/70" />
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-full animate-pulse rounded bg-base-200/50"
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5 rounded-2xl border border-base-content/10 bg-base-200/50 p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                  <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                </div>
                <div className="h-12 animate-pulse rounded-lg bg-base-200" />
                <div className="h-24 animate-pulse rounded-lg bg-base-200" />
                <div className="h-12 animate-pulse rounded-lg bg-primary/40" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
