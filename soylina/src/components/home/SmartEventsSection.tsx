import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { EventItem } from "@/types/content";
import { CountdownBanner } from "@/components/events/CountdownBanner";
import { EventCard } from "@/components/events/EventCard";

interface SmartEventsSectionProps {
  upcoming: EventItem[];
}

export function SmartEventsSection({ upcoming }: SmartEventsSectionProps) {
  const hasUpcoming = upcoming.length > 0;

  return (
    <section
      id="fechas"
      className="scroll-mt-20 border-y border-base-content/10 bg-base-200/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {hasUpcoming ? (
          <div className="space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                  Agenda
                </p>
                <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
                  Próximas fechas
                </h2>
              </div>
              <Link
                href="/fechas"
                className="inline-flex items-center gap-1 text-sm text-base-content/70 hover:text-accent"
              >
                Ver todas
                <IconArrowRight size={15} />
              </Link>
            </div>

            <CountdownBanner
              targetDate={upcoming[0].date}
              eventTitle={upcoming[0].title}
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {upcoming.slice(0, 3).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                Disponibilidad abierta
              </p>
              <h2 className="font-display text-2xl font-medium text-accent sm:text-3xl">
                Reservá fecha para tu casamiento, restaurante o evento privado.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/#contratar" className="btn btn-primary btn-md px-6">
                Consultar fecha
              </Link>
              <Link
                href="/fechas"
                className="inline-flex items-center gap-1 text-sm text-base-content/70 hover:text-accent"
              >
                Ver trayectoria
                <IconArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
