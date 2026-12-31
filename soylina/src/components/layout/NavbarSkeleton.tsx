export function NavbarSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/90 backdrop-blur-md"
    >
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="navbar-start flex items-center gap-2.5">
          <div className="h-7 w-7 animate-pulse rounded-full bg-base-200" />
          <div className="h-5 w-28 animate-pulse rounded bg-base-200" />
        </div>
        <div className="navbar-center hidden gap-7 md:flex">
          <div className="h-3.5 w-12 animate-pulse rounded bg-base-200" />
          <div className="h-3.5 w-14 animate-pulse rounded bg-base-200" />
          <div className="h-3.5 w-14 animate-pulse rounded bg-base-200" />
          <div className="h-3.5 w-12 animate-pulse rounded bg-base-200" />
        </div>
        <div className="navbar-end">
          <div className="h-8 w-24 animate-pulse rounded-lg bg-base-200" />
        </div>
      </div>
    </header>
  );
}
