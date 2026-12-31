import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { EventItem } from "@/types/content";
import { CountdownBanner } from "@/components/events/CountdownBanner";
import { EventCard } from "@/components/events/EventCard";

interface SmartEventsSectionProps {
  upcoming: EventItem[];
  locale: string;
  dict: Dictionary["events"];
}

export function SmartEventsSection({
  upcoming,
  locale,
  dict,
}: SmartEventsSectionProps) {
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
                  {dict.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
                  {dict.title}
                </h2>
              </div>
              <Link
                href="/fechas"
                className="inline-flex items-center gap-1 text-sm text-base-content/70 hover:text-accent"
              >
                {dict.viewAll}
                <IconArrowRight size={15} />
              </Link>
            </div>

            <CountdownBanner
              targetDate={upcoming[0].date}
              eventTitle={upcoming[0].title}
              label={dict.countdownLabel}
              units={dict.countdownUnits}
            />

            {upcoming.length === 1 ? (
              <EventCard
                event={upcoming[0]}
                locale={locale}
                dict={dict.card}
                featured
              />
            ) : (
              <div
                className={`grid grid-cols-1 gap-8 ${
                  upcoming.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                }`}
              >
                {upcoming.slice(0, 3).map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    locale={locale}
                    dict={dict.card}
                  />
                ))}
              </div>
            )}

            {/* Nota editorial de temporada de verano + invitación a contrataciones */}
            <div className="space-y-4 border-t border-base-content/10 pt-5">
              <div className="rounded-xl border border-secondary/20 bg-base-100/50 px-4 py-3.5 text-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-secondary">
                  {dict.summerSeason.eyebrow}
                </p>
                <p className="mt-1 text-base-content/80">
                  {dict.summerSeason.description}
                </p>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 text-sm sm:flex-row sm:items-center">
                <p className="text-base-content/65">{dict.availabilityInline}</p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    href="/fechas#mapa"
                    className="inline-flex shrink-0 items-center gap-1.5 text-base-content/70 transition-colors hover:text-accent"
                  >
                    {dict.mapLink}
                    <IconArrowRight size={15} />
                  </Link>
                  <Link
                    href="/#contratar"
                    className="inline-flex shrink-0 items-center gap-1.5 font-medium text-accent transition-colors hover:text-secondary"
                  >
                    {dict.availabilityCta}
                    <IconArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                {dict.summerSeason.eyebrow}
              </p>
              <h2 className="font-display text-2xl font-medium text-accent sm:text-3xl">
                {dict.summerSeason.title}
              </h2>
              <p className="text-sm leading-relaxed text-base-content/75">
                {dict.summerSeason.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/#contratar" className="btn btn-primary btn-md px-6">
                {dict.availabilityCta}
              </Link>
              <Link
                href="/fechas"
                className="inline-flex items-center gap-1 text-sm text-base-content/70 hover:text-accent"
              >
                {dict.trajectoryLink}
                <IconArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
