import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { SiteProfile } from "@/types/content";
import { SITE_CONFIG } from "@/lib/data/defaults";
import { isSafeHttpUrl } from "@/lib/url";

interface AboutSectionProps {
  profile: SiteProfile;
  dict: Dictionary["about"];
}

export function AboutSection({ profile, dict }: AboutSectionProps) {
  return (
    <section id="sobre-lina" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-base-200">
            <Image
              src={SITE_CONFIG.aboutImage}
              alt={dict.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[56%_center]"
            />
          </div>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                {dict.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
                {dict.title}
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-base-content/75">
              {profile.bioFull.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Bloque discreto de Trayectoria en Televisión (separado del portfolio vocal principal) */}
          <div
            id="trayectoria-tv"
            className="scroll-mt-24 space-y-5 border-t border-base-content/10 pt-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-base-content/55">
              {dict.tvHeading}
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-display text-lg font-medium text-base-content">
                    {dict.tvItems.cantaConmigo.title}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                    {dict.tvItems.cantaConmigo.channel}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-base-content/65">
                  {dict.tvItems.cantaConmigo.description}
                </p>
                <Link
                  href="/#musica"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-accent transition-colors hover:text-secondary"
                >
                  {dict.tvItems.cantaConmigo.cta}
                  <IconArrowRight size={13} />
                </Link>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-display text-lg font-medium text-base-content">
                    {dict.tvItems.laVoz.title}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                    {dict.tvItems.laVoz.channel}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-base-content/65">
                  {dict.tvItems.laVoz.description}
                </p>
                <a
                  href={SITE_CONFIG.laVozVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-base-content/65 transition-colors hover:text-secondary"
                >
                  {dict.tvItems.laVoz.cta}
                  <IconArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-base-content/10 pt-5">
            {isSafeHttpUrl(profile.epkPdfUrl) ? (
              <a
                href={profile.epkPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-secondary"
              >
                {dict.downloadEpk}
                <IconArrowRight size={15} />
              </a>
            ) : (
              <Link
                href={`/contratar?formato=${encodeURIComponent(
                  dict.requestEpkFormatParam
                )}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-secondary"
              >
                {dict.requestEpk}
                <IconArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
