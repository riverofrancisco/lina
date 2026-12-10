import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { SiteProfile } from "@/types/content";

interface AboutSectionProps {
  profile: SiteProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="sobre-lina" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-base-200">
            <Image
              src="/pictures/carousel/corrientes.webp"
              alt="Lina Rivero cantando en Avenida Corrientes"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
              Sobre Lina
            </p>
            <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
              Trayectoria en TV, eventos privados y el vivo real de Buenos Aires
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-base-content/75">
            {profile.bioFull.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-1">
            {profile.epkPdfUrl ? (
              <a
                href={profile.epkPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-secondary"
              >
                Descargar Press Kit (EPK)
                <IconArrowRight size={15} />
              </a>
            ) : (
              <Link
                href="/contratar?formato=Press%20Kit%20%2F%20Productora"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-secondary"
              >
                Solicitar Press Kit / Rider técnico
                <IconArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
