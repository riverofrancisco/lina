import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/data/defaults";
import { isSafeHttpUrl, serializeJsonLd } from "@/lib/url";
import {
  getEvents,
  getSiteProfile,
  getTrajectoryPlaces,
} from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CountdownBanner } from "@/components/events/CountdownBanner";
import { EventCard } from "@/components/events/EventCard";
import { TrajectoryMapSection } from "@/components/events/TrajectoryMapSection";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return buildPageMetadata({
    path: "/fechas",
    title: dict.events.page.metaTitle,
    description: dict.events.page.metaDescription,
  });
}

export default async function FechasPage() {
  const locale = DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const pageCopy = dict.events.page;

  const [profile, { upcoming, past }, trajectoryPlaces] = await Promise.all([
    getSiteProfile(locale),
    getEvents(locale),
    getTrajectoryPlaces(locale),
  ]);

  const eventsJsonLd =
    upcoming.length > 0
      ? upcoming.map((ev) => ({
          "@context": "https://schema.org",
          "@type": "MusicEvent",
          name: ev.title,
          startDate: ev.date,
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: ev.locationName,
            address: {
              "@type": "PostalAddress",
              addressCountry: ev.country || "AR",
            },
          },
          image: ev.picture
            ? ev.picture.startsWith("http")
              ? ev.picture
              : `${SITE_CONFIG.siteUrl}${ev.picture}`
            : `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage}`,
          performer: {
            "@type": "Person",
            name: profile.artistName,
            url: SITE_CONFIG.siteUrl,
          },
          ...(isSafeHttpUrl(ev.tickets)
            ? {
                offers: {
                  "@type": "Offer",
                  url: ev.tickets,
                },
              }
            : {}),
        }))
      : null;

  return (
    <div className="flex min-h-screen flex-col">
      {eventsJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(eventsJsonLd) }}
        />
      )}
      <Navbar artistName={profile.artistName} dict={dict.navbar} />
      <main id="main-content" className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
              {pageCopy.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-medium text-accent sm:text-5xl">
              {pageCopy.title}
            </h1>
          </div>

          {upcoming.length > 0 ? (
            <section className="space-y-8">
              <CountdownBanner
                targetDate={upcoming[0].date}
                eventTitle={upcoming[0].title}
                label={dict.events.countdownLabel}
                units={dict.events.countdownUnits}
              />

              {upcoming.length === 1 ? (
                <EventCard
                  event={upcoming[0]}
                  locale={dict.locale}
                  dict={dict.events.card}
                  featured
                />
              ) : (
                <div
                  className={`grid grid-cols-1 gap-8 ${
                    upcoming.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                  }`}
                >
                  {upcoming.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      locale={dict.locale}
                      dict={dict.events.card}
                    />
                  ))}
                </div>
              )}

              <div className="space-y-4 border-t border-base-content/10 pt-5">
                <div className="rounded-xl border border-secondary/20 bg-base-200/50 px-4 py-3.5 text-sm">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-secondary">
                    {dict.events.summerSeason.eyebrow}
                  </p>
                  <p className="mt-1 text-base-content/80">
                    {dict.events.summerSeason.description}
                  </p>
                </div>

                <div className="flex flex-col items-start justify-between gap-3 text-sm sm:flex-row sm:items-center">
                  <p className="text-base-content/65">
                    {dict.events.availabilityInline}
                  </p>
                  <Link
                    href="/contratar"
                    className="inline-flex shrink-0 items-center gap-1.5 font-medium text-accent transition-colors hover:text-secondary"
                  >
                    {dict.events.availabilityCta}
                    <IconArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </section>
          ) : (
            <section className="flex flex-col items-start justify-between gap-6 border-y border-base-content/10 py-8 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                  {dict.events.summerSeason.eyebrow}
                </p>
                <p className="font-display text-2xl font-medium text-base-content">
                  {dict.events.summerSeason.title}
                </p>
                <p className="text-sm leading-relaxed text-base-content/75">
                  {dict.events.summerSeason.description}
                </p>
              </div>
              <Link href="/contratar" className="btn btn-primary px-6">
                {pageCopy.emptyCta}
              </Link>
            </section>
          )}

          {/* Mapa interactivo de trayectoria (CABA, PBA, Villa Gesell, Entre Ríos y Barcelona) */}
          <TrajectoryMapSection
            places={trajectoryPlaces}
            dict={dict.events.map}
          />

          {past.length > 0 && (
            <section className="space-y-6 border-t border-base-content/10 pt-14">
              <h2 className="font-display text-2xl font-medium text-accent">
                {pageCopy.pastHeading}
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {past.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    locale={dict.locale}
                    dict={dict.events.card}
                    isPast
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer profile={profile} dict={dict.footer} />
    </div>
  );
}
