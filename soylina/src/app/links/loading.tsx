import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";

export default function LinksLoading() {
  const dict = getDictionary(DEFAULT_LOCALE).loading;

  return (
    <main
      role="status"
      aria-busy="true"
      aria-label={dict.pageAria}
      className="flex min-h-screen flex-col items-center justify-center bg-base-100 px-4 py-12"
    >
      <span className="sr-only">{dict.pageAria}</span>
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center space-y-2.5">
          <div className="h-10 w-48 animate-pulse rounded-lg bg-base-200" />
          <div className="h-4 w-32 animate-pulse rounded bg-base-200/70" />
        </div>

        <div className="space-y-2.5">
          <div className="h-16 w-full animate-pulse rounded-xl bg-primary/35" />

          <div className="space-y-2.5 pt-28 sm:pt-0">
            <div className="h-16 w-full animate-pulse rounded-xl bg-base-200/80" />
            <div className="py-1">
              <div className="h-px w-full bg-base-content/10" />
            </div>
            <div className="h-12 w-full animate-pulse rounded-xl bg-base-200/70" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-base-200/70" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-base-200/70" />
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <div className="h-16 animate-pulse rounded-xl bg-base-200/70" />
              <div className="h-16 animate-pulse rounded-xl bg-base-200/70" />
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="h-8 w-44 animate-pulse rounded-full bg-base-200/60" />
        </div>
      </div>
    </main>
  );
}
