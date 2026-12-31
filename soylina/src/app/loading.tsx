import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { NavbarSkeleton } from "@/components/layout/NavbarSkeleton";

export default function HomeLoading() {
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

      <main className="flex-1">
        {/* Hero skeleton */}
        <section className="flex min-h-[82vh] items-center justify-center bg-base-100 px-4 sm:min-h-[88vh]">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center space-y-6">
            <div className="h-14 w-64 animate-pulse rounded-xl bg-base-200 sm:h-16 sm:w-80" />
            <div className="h-4 w-44 animate-pulse rounded bg-base-200/80" />
            <div className="flex gap-3.5 pt-3">
              <div className="h-12 w-40 animate-pulse rounded-lg bg-base-200" />
              <div className="h-12 w-44 animate-pulse rounded-lg bg-base-200/70" />
            </div>
          </div>
        </section>

        {/* Credentials strip skeleton */}
        <div className="border-y border-base-content/10 py-5">
          <div className="mx-auto flex max-w-6xl justify-center gap-10 px-4">
            <div className="h-4 w-32 animate-pulse rounded bg-base-200/70" />
            <div className="h-4 w-28 animate-pulse rounded bg-base-200/70" />
            <div className="hidden h-4 w-32 animate-pulse rounded bg-base-200/70 sm:block" />
            <div className="hidden h-4 w-24 animate-pulse rounded bg-base-200/70 md:block" />
          </div>
        </div>

        {/* Services grid skeleton */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <div className="h-3 w-24 animate-pulse rounded bg-base-200" />
              <div className="h-9 w-64 animate-pulse rounded-lg bg-base-200" />
              <div className="h-4 w-full max-w-lg animate-pulse rounded bg-base-200/70" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-base-200/80" />
                  <div className="h-6 w-36 animate-pulse rounded bg-base-200" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full animate-pulse rounded bg-base-200/60" />
                    <div className="h-3.5 w-4/5 animate-pulse rounded bg-base-200/60" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
