import type { Metadata } from "next";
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
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { SITE_CONFIG } from "@/lib/data/defaults";
import { getSiteProfile } from "@/lib/data/queries";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return {
    title: dict.linksPage.metaTitle,
    description: dict.linksPage.metaDescription,
  };
}

export default async function LinksPage() {
  const locale = DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const copy = dict.linksPage;
  const profile = await getSiteProfile(locale);

  const musicLinks = [
    {
      title: copy.latestVideoTitle,
      href: SITE_CONFIG.latestVideoUrl,
      icon: IconBrandYoutube,
    },
    {
      title: copy.spotifySoloTitle,
      href: profile.socialLinks.spotifySolo,
      icon: IconBrandSpotify,
    },
    {
      title: copy.bandTitle,
      href: profile.socialLinks.spotifyBand || profile.socialLinks.youtube,
      icon: IconUsersGroup,
    },
  ];

  const quickSocialLinks = [
    {
      label: copy.quickSocial.instagramLabel,
      ariaLabel: copy.quickSocial.instagramAria,
      href: profile.socialLinks.instagram,
      icon: IconBrandInstagram,
    },
    {
      label: copy.quickSocial.tiktokLabel,
      ariaLabel: copy.quickSocial.tiktokAria,
      href: profile.socialLinks.tiktok,
      icon: IconBrandTiktok,
    },
    {
      label: copy.quickSocial.whatsappLabel,
      ariaLabel: copy.quickSocial.whatsappAria,
      href: `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
        copy.quickSocial.whatsappPrefill
      )}`,
      icon: IconBrandWhatsapp,
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={SITE_CONFIG.linksVideoPoster}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover"
      >
        <source src={SITE_CONFIG.linksVideo} type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-base-100/45 via-base-100/25 to-base-100/60"
      />

      <div className="relative z-10 w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="font-display text-4xl font-medium tracking-wide text-accent drop-shadow-md sm:text-5xl">
            {profile.artistName}
          </h1>
          <p className="text-sm font-medium tracking-wide text-base-content/90 drop-shadow">
            {profile.tagline}
          </p>
        </div>

        <nav aria-label={copy.navAriaLabel} className="space-y-2.5">
          <Link
            href="/contratar"
            className="flex w-full items-center gap-3.5 rounded-xl border border-primary-content/15 bg-primary/75 px-4 py-3.5 text-left text-primary-content shadow-lg shadow-black/30 backdrop-blur-md transition-all hover:bg-primary/90"
          >
            <IconCalendarEvent size={21} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">
                {copy.bookingTitle}
              </span>
              <span className="block truncate text-xs text-primary-content/85">
                {copy.bookingSubtitle}
              </span>
            </span>
          </Link>

          <div className="space-y-2.5 pt-28 sm:pt-0">
            {profile.showTipLink && profile.socialLinks.mercadopago && (
              <a
                href={profile.socialLinks.mercadopago}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-3.5 rounded-xl border border-secondary/55 bg-base-100/50 px-4 py-3.5 text-left text-base-content shadow-lg shadow-black/30 backdrop-blur-md transition-colors hover:border-secondary hover:bg-base-100/75"
              >
                <IconHeartHandshake
                  size={21}
                  className="shrink-0 text-secondary"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-accent">
                    {copy.tipTitle}
                  </span>
                  <span className="block truncate text-xs text-base-content/75">
                    {copy.tipSubtitle}
                  </span>
                </span>
              </a>
            )}

            <div className="py-1">
              <div className="h-px w-full bg-base-content/15" />
            </div>

            {musicLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center gap-3.5 rounded-xl border border-base-content/20 bg-base-100/45 px-4 py-3 text-left text-sm font-medium text-base-content shadow-md shadow-black/25 backdrop-blur-md transition-colors hover:border-accent/60 hover:bg-base-100/70 hover:text-accent"
                >
                  <Icon size={20} className="shrink-0 text-secondary" />
                  <span className="min-w-0 flex-1 truncate">{item.title}</span>
                </a>
              );
            })}

            <div className="grid grid-cols-3 gap-2.5 pt-0.5">
              {quickSocialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-base-content/20 bg-base-100/45 px-2 py-3 text-center text-xs font-medium text-base-content shadow-md shadow-black/25 backdrop-blur-md transition-colors hover:border-accent/60 hover:bg-base-100/70 hover:text-accent"
                  >
                    <Icon size={20} className="text-secondary" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-base-100/40 px-4 py-2 text-xs font-medium text-base-content/90 backdrop-blur-md transition-colors hover:bg-base-100/70 hover:text-accent"
          >
            <IconWorld size={15} />
            {copy.officialWebsiteCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
