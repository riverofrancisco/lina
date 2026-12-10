import type { Metadata } from "next";
import Link from "next/link";
import { getEvents, getSiteProfile } from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CountdownBanner } from "@/components/events/CountdownBanner";
import { EventCard } from "@/components/events/EventCard";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fechas y Trayectoria",
  description:
    "Próximas fechas en vivo de Lina Rivero, trayectoria y disponibilidad para eventos privados.",
};

export default async function FechasPage() {
  const [profile, { upcoming, past }] = await Promise.all([
    getSiteProfile(),
    getEvents(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
              Agenda
            </p>
            <h1 className="font-display text-4xl font-medium text-accent sm:text-5xl">
              Fechas y trayectoria
            </h1>
          </div>

          {upcoming.length > 0 ? (
            <section className="space-y-8">
              <CountdownBanner
                targetDate={upcoming[0].date}
                eventTitle={upcoming[0].title}
              />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {upcoming.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          ) : (
            <section className="flex flex-col items-start justify-between gap-6 border-y border-base-content/10 py-8 md:flex-row md:items-center">
              <div className="max-w-xl space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                  Disponibilidad abierta
                </p>
                <p className="font-display text-2xl font-medium text-base-content">
                  Sin fechas abiertas al público por el momento — disponible para
                  eventos privados.
                </p>
              </div>
              <Link href="/contratar" className="btn btn-primary px-6">
                Consultar fecha
              </Link>
            </section>
          )}

          {past.length > 0 && (
            <section className="space-y-6">
              <h2 className="font-display text-2xl font-medium text-accent">
                Recorrido destacado
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {past.map((event) => (
                  <EventCard key={event.id} event={event} isPast />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
