import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { EventItem } from "@/types/content";
import { isSafeHttpUrl } from "@/lib/url";

interface EventCardProps {
  event: EventItem;
  locale: string;
  dict: Dictionary["events"]["card"];
  isPast?: boolean;
  featured?: boolean;
}

export function EventCard({
  event,
  locale,
  dict,
  isPast = false,
  featured = false,
}: EventCardProps) {
  const dateObj = new Date(event.date);
  const validDate = !Number.isNaN(dateObj.getTime());

  const formattedDate = validDate
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "America/Argentina/Buenos_Aires",
      }).format(dateObj)
    : "";

  const formattedTime = validDate
    ? new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Argentina/Buenos_Aires",
      }).format(dateObj)
    : "";

  const timeDisplay =
    event.scheduleLabel || `${formattedTime} ${dict.timeSuffix}`;

  const hasTicketUrl = isSafeHttpUrl(event.tickets);
  const safeLocationLink = isSafeHttpUrl(event.locationLink)
    ? event.locationLink
    : null;

  if (featured) {
    return (
      <article className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-base-content/10 bg-base-100/60 p-4 sm:p-5 md:grid-cols-12 md:gap-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-base-200 md:col-span-5">
          <Image
            src={event.picture || "/pictures/carousel/toma1.webp"}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-2.5 md:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            {dict.upcomingBadge} · {formattedDate} · {timeDisplay}
          </p>
          <h3 className="font-display text-2xl font-medium text-accent sm:text-3xl">
            {event.title}
          </h3>
          <p className="text-sm text-base-content/70">
            {safeLocationLink ? (
              <a
                href={safeLocationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {event.locationName}
              </a>
            ) : (
              event.locationName
            )}
          </p>

          {event.tickets && (
            <div className="pt-2">
              {hasTicketUrl ? (
                <a
                  href={event.tickets}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-secondary"
                >
                  {dict.ticketsCta}
                  <IconArrowUpRight size={15} />
                </a>
              ) : (
                <span className="inline-block text-xs uppercase tracking-[0.16em] text-base-content/55">
                  {event.tickets}
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col gap-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-base-200">
        <Image
          src={event.picture || "/pictures/carousel/toma1.webp"}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary">
          {isPast
            ? event.eventType || dict.pastFallbackType
            : `${formattedDate} · ${timeDisplay}`}
        </p>
        <h3 className="font-display text-xl font-medium text-base-content">
          {event.title}
        </h3>
        <p className="text-sm text-base-content/65">
          {safeLocationLink ? (
            <a
              href={safeLocationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {event.locationName}
            </a>
          ) : (
            event.locationName
          )}
        </p>

        {!isPast && event.tickets && (
          <div className="pt-2">
            {hasTicketUrl ? (
              <a
                href={event.tickets}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-secondary"
              >
                {dict.ticketsCta}
                <IconArrowUpRight size={15} />
              </a>
            ) : (
              <span className="text-xs text-base-content/60">
                {event.tickets}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
