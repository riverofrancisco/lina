"use client";

import dynamic from "next/dynamic";
import type { Dictionary } from "@/dictionaries";
import type { TrajectoryPlace } from "@/types/content";

const DynamicTrajectoryMap = dynamic(
  () => import("@/components/events/TrajectoryMap"),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-6" aria-busy="true">
        <div className="h-9 w-full animate-pulse rounded-lg bg-base-200/60" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-[420px] w-full animate-pulse rounded-2xl border border-base-content/10 bg-base-200/60 sm:h-[480px] lg:col-span-8" />
          <div className="h-[420px] w-full animate-pulse rounded-2xl border border-base-content/10 bg-base-200/50 sm:h-[480px] lg:col-span-4" />
        </div>
      </div>
    ),
  }
);

interface TrajectoryMapSectionProps {
  places: TrajectoryPlace[];
  dict: Dictionary["events"]["map"];
}

export function TrajectoryMapSection({
  places,
  dict,
}: TrajectoryMapSectionProps) {
  return (
    <section id="mapa" className="scroll-mt-24 space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
          {dict.eyebrow}
        </p>
        <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
          {dict.title}
        </h2>
        <p className="text-sm leading-relaxed text-base-content/70">
          {dict.subtitle}
        </p>
      </div>

      <span className="sr-only" role="status">
        {dict.loading}
      </span>

      <DynamicTrajectoryMap places={places} dict={dict} />
    </section>
  );
}
