import Link from "next/link";
import { IconBrandSpotify, IconPlayerPlay } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";

interface CredentialsStripProps {
  spotifyUrl: string;
  dict: Dictionary["credentials"];
}

export function CredentialsStrip({ spotifyUrl, dict }: CredentialsStripProps) {
  return (
    <section
      aria-label={dict.sectionAriaLabel}
      className="border-y border-base-content/10"
    >
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-between">
          <li>
            <Link
              href="/#musica"
              className="group inline-flex items-center gap-2 transition-colors"
            >
              <IconPlayerPlay
                size={13}
                className="text-secondary transition-transform group-hover:scale-110"
              />
              <span className="font-display text-sm font-medium tracking-wide text-accent transition-colors group-hover:text-secondary">
                {dict.laVoz}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-base-content/45">
                {dict.laVozChannel}
              </span>
            </Link>
          </li>

          <li>
            <Link
              href="/#musica"
              className="group inline-flex items-center gap-2 transition-colors"
            >
              <IconPlayerPlay
                size={13}
                className="text-secondary transition-transform group-hover:scale-110"
              />
              <span className="font-display text-sm font-medium tracking-wide text-accent transition-colors group-hover:text-secondary">
                {dict.cantaConmigo}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-base-content/45">
                {dict.cantaConmigoChannel}
              </span>
            </Link>
          </li>

          <li>
            <Link
              href="/#servicios"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-base-content/65 transition-colors hover:text-accent"
            >
              {dict.events}
            </Link>
          </li>

          <li>
            <Link
              href="/#musica"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-base-content/65 transition-colors hover:text-accent"
            >
              {dict.band}
            </Link>
          </li>

          <li>
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-base-content/70 transition-colors hover:text-secondary"
            >
              <IconBrandSpotify
                size={16}
                className="text-secondary transition-transform group-hover:scale-105"
              />
              <span>{dict.spotify}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
