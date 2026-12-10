import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { EventItem } from "@/types/content";

interface EventCardProps {
  event: EventItem;
  locale: string;
  dict: Dictionary["events"]["card"];
  isPast?: boolean;
}

export function EventCard({
  event,
  locale,
  dict,
  isPast = false,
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

  const hasTicketUrl =
    typeof event.tickets === "string" && /^https?:\/\//i.test(event.tickets);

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
            : `${formattedDate} · ${formattedTime} ${dict.timeSuffix}`}
        </p>
        <h3 className="font-display text-xl font-medium text-base-content">
          {event.title}
        </h3>
        <p className="text-sm text-base-content/65">
          {event.locationLink ? (
            <a
              href={event.locationLink}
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
