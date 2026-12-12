import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { SiteProfile } from "@/types/content";
import { SITE_CONFIG } from "@/lib/data/defaults";

interface HeroSectionProps {
  profile: SiteProfile;
  dict: Dictionary["hero"];
}

export function HeroSection({ profile, dict }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden sm:min-h-[88vh]">
      {/* Video artístico de fondo */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={SITE_CONFIG.heroVideoPoster}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={SITE_CONFIG.heroVideo} type="video/mp4" />
      </video>

      {/* Velo degradado suave que garantiza lectura y funde con el fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base-100/55 via-base-100/35 to-base-100"
      />

      {/* Contenido ultra minimalista: nombre, bajada breve y 2 CTAs */}
      <div className="relative z-10 mx-auto max-w-3xl space-y-6 px-4 text-center sm:px-6">
        <div className="space-y-3">
          <h1 className="font-display text-5xl font-medium tracking-wide text-accent drop-shadow-md sm:text-6xl lg:text-7xl">
            {profile.artistName}
          </h1>
          <p className="text-sm font-medium uppercase tracking-[0.26em] text-base-content/90 drop-shadow sm:text-base">
            {profile.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
          <Link
            href="/#contratar"
            className="btn btn-primary btn-md px-7 font-medium shadow-lg shadow-black/30"
          >
            {dict.primaryCta}
            <IconArrowRight size={18} />
          </Link>
          <Link
            href="/#musica"
            className="btn btn-md border border-base-content/25 bg-base-100/45 px-6 font-medium text-base-content backdrop-blur-md hover:border-accent/60 hover:bg-base-100/75 hover:text-accent"
          >
            {dict.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
