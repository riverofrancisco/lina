import Link from "next/link";
import {
  IconBrandInstagram,
  IconBrandSpotify,
  IconBrandTiktok,
  IconBrandYoutube,
} from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { SiteProfile } from "@/types/content";
import { SITE_CONFIG } from "@/lib/data/defaults";

interface FooterProps {
  profile: SiteProfile;
  dict: Dictionary["footer"];
}

export function Footer({ profile, dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-content/10 bg-base-100 text-base-content">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <Link
              href="/"
              className="font-display text-xl font-medium text-accent"
            >
              {profile.artistName}
            </Link>
            <p className="text-xs text-base-content/55">
              {profile.tagline} · {dict.locationSuffix}
            </p>
          </div>

          <nav
            aria-label={dict.navAriaLabel}
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-base-content/70"
          >
            <Link href="/#servicios" className="hover:text-accent">
              {dict.links.shows}
            </Link>
            <Link href="/fechas" className="hover:text-accent">
              {dict.links.events}
            </Link>
            <Link href="/galeria" className="hover:text-accent">
              {dict.links.gallery}
            </Link>
            <Link href="/contratar" className="hover:text-accent">
              {dict.links.booking}
            </Link>
            <Link href="/links" className="hover:text-accent">
              {dict.links.hub}
            </Link>
          </nav>

          <div className="flex items-center gap-3 text-base-content/65">
            <a
              href={profile.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.socialAria.instagram}
              className="transition-colors hover:text-secondary"
            >
              <IconBrandInstagram size={20} />
            </a>
            <a
              href={profile.socialLinks.spotifySolo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.socialAria.spotify}
              className="transition-colors hover:text-secondary"
            >
              <IconBrandSpotify size={20} />
            </a>
            <a
              href={profile.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.socialAria.youtube}
              className="transition-colors hover:text-secondary"
            >
              <IconBrandYoutube size={20} />
            </a>
            <a
              href={profile.socialLinks.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.socialAria.tiktok}
              className="transition-colors hover:text-secondary"
            >
              <IconBrandTiktok size={20} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-base-content/10 pt-6 text-xs text-base-content/45 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.artistName} ·{" "}
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
          </p>
          <p>
            {dict.developmentPrefix}{" "}
            <a
              href={SITE_CONFIG.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {SITE_CONFIG.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
