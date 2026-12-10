import Image from "next/image";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { SiteProfile } from "@/types/content";

interface HeroSectionProps {
  profile: SiteProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-secondary">
            Buenos Aires · Eventos y Shows en Vivo
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-accent sm:text-5xl lg:text-6xl">
            Voz y piano en vivo para momentos inolvidables.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-base-content/75 sm:text-lg">
            {profile.bioShort}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#contratar"
              className="btn btn-primary btn-md px-6 font-medium"
            >
              Contratar Show
              <IconArrowRight size={18} />
            </Link>
            <Link
              href="/#musica"
              className="btn btn-ghost btn-md text-accent hover:bg-base-200 hover:text-secondary"
            >
              Ver videos y música
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-base-200 lg:max-w-none">
            <Image
              src="/pictures/carousel/carousel_1.webp"
              alt="Lina Rivero cantando en vivo"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
