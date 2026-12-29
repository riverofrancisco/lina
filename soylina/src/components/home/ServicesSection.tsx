import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { ShowService } from "@/types/content";

interface ServicesSectionProps {
  services: ShowService[];
  dict: Dictionary["services"];
}

export function ServicesSection({ services, dict }: ServicesSectionProps) {
  return (
    <section id="servicios" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
            {dict.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
            {dict.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="group flex flex-col gap-4">
              {service.imageUrl && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-base-200">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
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
                  href={`/contratar?formato=${encodeURIComponent(service.title)}`}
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
