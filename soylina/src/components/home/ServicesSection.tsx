import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { ShowService } from "@/types/content";

interface ServicesSectionProps {
  services: ShowService[];
  dict: Dictionary["services"];
  bookingFormDict: Dictionary["booking"]["form"];
}

export function ServicesSection({
  services,
  dict,
  bookingFormDict,
}: ServicesSectionProps) {
  const getServiceBookingHref = (slug: string, fallbackTitle: string) => {
    const params = new URLSearchParams();
    if (slug === "recepcion-1") {
      params.set("evento", bookingFormDict.eventTypes[0]);
      params.set("formato", bookingFormDict.showFormats[0]);
    } else if (slug === "recepcion-2") {
      params.set("evento", bookingFormDict.eventTypes[1]);
      params.set("formato", bookingFormDict.showFormats[1]);
    } else if (slug === "animacion") {
      params.set("evento", bookingFormDict.eventTypes[1]);
      params.set("formato", bookingFormDict.showFormats[2]);
    } else {
      params.set("formato", fallbackTitle);
    }
    return `/contratar?${params.toString()}`;
  };

  return (
    <section id="servicios" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
            {dict.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
            {dict.title}
          </h2>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-base-content/60">
            {dict.occasions}
          </p>
          <p className="text-sm leading-relaxed text-base-content/75 sm:text-base">
            {dict.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="group flex flex-col gap-4">
              {service.imageUrl && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-base-200">
                  <Image
                    src={service.imageUrl}
                    alt={`${dict.imageAltPrefix} — ${service.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-medium text-base-content">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-base-content/70">
                    {service.description}
                  </p>
                </div>

                <Link
                  href={getServiceBookingHref(service.slug, service.title)}
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-secondary"
                >
                  {dict.cta}
                  <IconArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
