import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md space-y-5">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-secondary">
          404
        </p>
        <h1 className="font-display text-4xl font-medium text-accent">
          Página no encontrada
        </h1>
        <p className="text-sm text-base-content/70">
          El enlace que buscaste cambió o no existe.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/" className="btn btn-ghost btn-sm text-accent">
            Volver al inicio
          </Link>
          <Link href="/contratar" className="btn btn-primary btn-sm px-5">
            Contratar Show
          </Link>
        </div>
      </div>
    </main>
  );
}
