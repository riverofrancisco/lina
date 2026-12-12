import Link from "next/link";
import { IconBrandSpotify, IconPlayerPlay } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";

interface CredentialsStripProps {
  spotifyUrl: string;
  dict: Dictionary["credentials"];
}

function CredentialsItems({
  spotifyUrl,
  dict,
  duplicate = false,
}: CredentialsStripProps & { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
    >
      <li>
        <Link
          href="/#musica"
          tabIndex={duplicate ? -1 : undefined}
          className="group inline-flex items-center gap-2 whitespace-nowrap transition-colors"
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

      <li aria-hidden="true" className="text-base-content/25">
        ·
      </li>

      <li>
        <Link
          href="/#trayectoria-tv"
          tabIndex={duplicate ? -1 : undefined}
          className="group inline-flex items-center gap-2 whitespace-nowrap transition-colors"
        >
          <span className="font-display text-sm font-medium tracking-wide text-base-content/80 transition-colors group-hover:text-accent">
            {dict.laVoz}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-base-content/45">
            {dict.laVozChannel}
          </span>
        </Link>
      </li>

      <li aria-hidden="true" className="text-base-content/25">
        ·
      </li>

      <li>
        <Link
          href="/#servicios"
          tabIndex={duplicate ? -1 : undefined}
          className="inline-flex items-center whitespace-nowrap text-xs uppercase tracking-[0.2em] text-base-content/65 transition-colors hover:text-accent"
        >
          {dict.events}
        </Link>
      </li>

      <li aria-hidden="true" className="text-base-content/25">
        ·
      </li>

      <li>
        <Link
          href="/#musica"
          tabIndex={duplicate ? -1 : undefined}
          className="inline-flex items-center whitespace-nowrap text-xs uppercase tracking-[0.2em] text-base-content/65 transition-colors hover:text-accent"
        >
          {dict.band}
        </Link>
      </li>

      <li aria-hidden="true" className="text-base-content/25">
        ·
      </li>

      <li>
        <a
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : undefined}
          className="group inline-flex items-center gap-1.5 whitespace-nowrap text-xs uppercase tracking-[0.2em] text-base-content/70 transition-colors hover:text-secondary"
        >
          <IconBrandSpotify
            size={16}
            className="text-secondary transition-transform group-hover:scale-105"
          />
          <span>{dict.spotify}</span>
        </a>
      </li>

      <li aria-hidden="true" className="text-base-content/25">
        ·
      </li>
    </ul>
  );
}

export function CredentialsStrip({ spotifyUrl, dict }: CredentialsStripProps) {
  return (
    <section
      aria-label={dict.sectionAriaLabel}
      className="overflow-hidden border-y border-base-content/10 py-5"
    >
      <div className="marquee-mask w-full overflow-hidden">
        <div className="marquee-track">
          <CredentialsItems spotifyUrl={spotifyUrl} dict={dict} />
          <CredentialsItems spotifyUrl={spotifyUrl} dict={dict} duplicate />
          <CredentialsItems spotifyUrl={spotifyUrl} dict={dict} duplicate />
          <CredentialsItems spotifyUrl={spotifyUrl} dict={dict} duplicate />
        </div>
      </div>
    </section>
  );
}
