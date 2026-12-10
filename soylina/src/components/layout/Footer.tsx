import Link from "next/link";
import {
  IconBrandInstagram,
  IconBrandSpotify,
  IconBrandTiktok,
  IconBrandYoutube,
} from "@tabler/icons-react";
import type { SiteProfile } from "@/types/content";

interface FooterProps {
  profile: SiteProfile;
}

export function Footer({ profile }: FooterProps) {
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
              {profile.tagline} · Buenos Aires
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-base-content/70"
          >
            <Link href="/#servicios" className="hover:text-accent">
              Shows
            </Link>
            <Link href="/fechas" className="hover:text-accent">
              Fechas
            </Link>
            <Link href="/galeria" className="hover:text-accent">
              Galería
            </Link>
            <Link href="/contratar" className="hover:text-accent">
              Contratar
            </Link>
            <Link href="/links" className="hover:text-accent">
              Links
            </Link>
          </nav>

          <div className="flex items-center gap-3 text-base-content/65">
            <a
              href={profile.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-secondary"
            >
              <IconBrandInstagram size={20} />
            </a>
            <a
              href={profile.socialLinks.spotifySolo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spotify"
              className="transition-colors hover:text-secondary"
            >
              <IconBrandSpotify size={20} />
            </a>
            <a
              href={profile.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="transition-colors hover:text-secondary"
            >
              <IconBrandYoutube size={20} />
            </a>
            <a
              href={profile.socialLinks.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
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
            Desarrollo:{" "}
            <a
              href="https://frivero.com.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              FREDI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
