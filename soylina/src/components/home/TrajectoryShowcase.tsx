"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";

interface TrajectoryShowcaseProps {
  dict: Dictionary["about"];
  laVozVideoUrl: string;
}

export function TrajectoryShowcase({
  dict,
  laVozVideoUrl,
}: TrajectoryShowcaseProps) {
  const [page, setPage] = useState<0 | 1>(0);

  const togglePrev = () => setPage((p) => (p === 0 ? 1 : 0));
  const toggleNext = () => setPage((p) => (p === 0 ? 1 : 0));

  return (
    <div
      id="trayectoria-tv"
      className="scroll-mt-24 space-y-5 border-t border-base-content/10 pt-6"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-base-content/60">
          {page === 0 ? dict.tvHeading : dict.teachingHeading}
        </p>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 text-[11px] tabular-nums text-base-content/60">
            {page + 1} / 2
          </span>
          <button
            type="button"
            onClick={togglePrev}
            aria-label={dict.trajectoryPrevAria}
            className="btn btn-ghost btn-xs btn-circle border border-base-content/15 text-base-content/75 hover:border-secondary hover:text-accent"
          >
            <IconChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={toggleNext}
            aria-label={dict.trajectoryNextAria}
            className="btn btn-ghost btn-xs btn-circle border border-base-content/15 text-base-content/75 hover:border-secondary hover:text-accent"
          >
            <IconChevronRight size={15} />
          </button>
        </div>
      </div>

      {page === 0 ? (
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
              href={laVozVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-base-content/65 transition-colors hover:text-secondary"
            >
              {dict.tvItems.laVoz.cta}
              <IconArrowUpRight size={13} />
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="flex items-baseline gap-2">
              <h3 className="font-display text-lg font-medium text-base-content">
                {dict.teachingItems.musicTeacher.title}
              </h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                {dict.teachingItems.musicTeacher.period}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-base-content/65">
              {dict.teachingItems.musicTeacher.description}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline gap-2">
              <h3 className="font-display text-lg font-medium text-base-content">
                {dict.teachingItems.musicalTheater.title}
              </h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                {dict.teachingItems.musicalTheater.period}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-base-content/65">
              {dict.teachingItems.musicalTheater.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
