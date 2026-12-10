import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  IconBrandInstagram,
  IconBrandSpotify,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconBrandYoutube,
  IconCalendarEvent,
  IconHeartHandshake,
  IconUsersGroup,
  IconWorld,
} from "@tabler/icons-react";
import { getSiteProfile } from "@/lib/data/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Links y Redes",
  description:
    "Escuchá a Lina Rivero en Spotify, mirá sus videos, seguila en redes o contratá su show.",
};

export default async function LinksPage() {
  const profile = await getSiteProfile();

  const links = [
    {
      title: "Contratar Show / Eventos",
      subtitle: "Casamientos, restaurantes y privados",
      href: "/contratar",
      internal: true,
      featured: true,
      icon: IconCalendarEvent,
    },
    {
      title: "Último Videoclip en YouTube",
      href: "https://www.youtube.com/watch?v=JwG6TX8m9eg",
      internal: false,
      featured: false,
      icon: IconBrandYoutube,
    },
    {
      title: "Spotify · Lina Rivero",
      href: profile.socialLinks.spotifySolo,
      internal: false,
      featured: false,
      icon: IconBrandSpotify,
    },
    {
      title: "Que Nos Queda (Banda)",
      href: profile.socialLinks.spotifyBand || profile.socialLinks.youtube,
      internal: false,
      featured: false,
      icon: IconUsersGroup,
    },
    {
      title: "Instagram @_linarivero",
      href: profile.socialLinks.instagram,
      internal: false,
      featured: false,
      icon: IconBrandInstagram,
    },
    {
      title: "TikTok @_linarivero",
      href: profile.socialLinks.tiktok,
      internal: false,
      featured: false,
      icon: IconBrandTiktok,
    },
    {
      title: "WhatsApp Directo",
      href: `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
        "Hola Lina! Te escribo desde tu página de links."
      )}`,
      internal: false,
      featured: false,
      icon: IconBrandWhatsapp,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-14">
      <div className="w-full max-w-sm space-y-7">
        <div className="flex flex-col items-center space-y-3 text-center">
          <div className="relative h-20 w-20 overflow-hidden rounded-full bg-base-200">
            <Image
              src="/pictures/carousel/carousel_1.webp"
              alt="Lina Rivero"
              fill
              priority
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-medium text-accent">
              {profile.artistName}
            </h1>
            <p className="text-xs text-base-content/60">
              {profile.tagline} · Buenos Aires
            </p>
          </div>
        </div>

        <nav aria-label="Enlaces de Lina Rivero" className="space-y-2.5">
          {links.map((item) => {
            const Icon = item.icon;
            const classes = item.featured
              ? "flex w-full items-center gap-3.5 rounded-xl bg-primary px-4 py-3.5 text-left text-primary-content transition-opacity hover:opacity-95"
              : "flex w-full items-center gap-3.5 rounded-xl border border-base-content/10 bg-base-200/70 px-4 py-3 text-left text-sm text-base-content transition-colors hover:border-secondary/50 hover:text-accent";

            const inner = (
              <>
                <Icon
                  size={20}
                  className={item.featured ? "shrink-0" : "shrink-0 text-secondary"}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="block truncate text-xs text-primary-content/80">
                      {item.subtitle}
                    </span>
                  )}
                </span>
              </>
            );

            return item.internal ? (
              <Link key={item.title} href={item.href} className={classes}>
                {inner}
              </Link>
            ) : (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
              >
                {inner}
              </a>
            );
          })}

          {profile.showTipLink && profile.socialLinks.mercadopago && (
            <div className="pt-2">
              <a
                href={profile.socialLinks.mercadopago}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-3.5 rounded-xl border border-accent/25 px-4 py-3 text-left transition-colors hover:border-accent"
              >
                <IconHeartHandshake size={20} className="shrink-0 text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-accent">
                    Apoyá mi música en vivo
                  </span>
                  <span className="block text-xs text-base-content/55">
                    Gorra virtual · Mercado Pago
                  </span>
                </span>
              </a>
            </div>
          )}
        </nav>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-base-content/60 transition-colors hover:text-accent"
          >
            <IconWorld size={15} />
            Ir al sitio web oficial
          </Link>
        </div>
      </div>
    </main>
  );
}
