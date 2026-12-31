"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/dictionaries";

interface CountdownBannerProps {
  targetDate: string;
  eventTitle: string;
  label: string;
  units: Dictionary["events"]["countdownUnits"];
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function getTimeRemaining(targetDate: string): TimeParts | null {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function RollingDigit({ digit }: { digit: number }) {
  return (
    <span className="relative inline-block h-[1.15em] w-[1ch] overflow-hidden align-top leading-[1.15]">
      <span
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{ transform: `translate3d(0, -${digit * 10}%, 0)` }}
      >
        {DIGITS.map((n) => (
          <span
            key={n}
            className="flex h-[1.15em] shrink-0 items-center justify-center leading-[1.15]"
          >
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

function RollingNumber({
  value,
  minDigits = 2,
}: {
  value: number | null;
  minDigits?: number;
}) {
  if (value === null) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-[1.15em] items-center font-mono text-2xl font-semibold leading-[1.15] tabular-nums text-base-content/40 sm:text-3xl"
      >
        {"--"}
      </span>
    );
  }

  const formatted = String(Math.max(0, value)).padStart(minDigits, "0");

  return (
    <span
      className="inline-flex font-mono text-2xl font-semibold leading-[1.15] tabular-nums text-base-content sm:text-3xl"
      aria-live="off"
    >
      <span className="sr-only">{formatted}</span>
      <span aria-hidden="true" className="inline-flex">
        {formatted.split("").map((char, idx) => (
          <RollingDigit key={idx} digit={Number(char)} />
        ))}
      </span>
    </span>
  );
}

export function CountdownBanner({
  targetDate,
  eventTitle,
  label,
  units,
}: CountdownBannerProps) {
  const [mounted, setMounted] = useState(false);
  const [remaining, setRemaining] = useState<TimeParts | null>(null);

  useEffect(() => {
    setMounted(true);
    setRemaining(getTimeRemaining(targetDate));
    const interval = setInterval(() => {
      setRemaining(getTimeRemaining(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (mounted && !remaining) return null;

  const segments = [
    {
      value: remaining ? remaining.days : null,
      label: units.days,
      minDigits: remaining && remaining.days >= 100 ? 3 : 2,
    },
    { value: remaining ? remaining.hours : null, label: units.hours, minDigits: 2 },
    { value: remaining ? remaining.minutes : null, label: units.minutes, minDigits: 2 },
    { value: remaining ? remaining.seconds : null, label: units.seconds, minDigits: 2 },
  ];

  return (
    <div className="flex min-h-[96px] flex-col items-start justify-between gap-4 border-y border-base-content/10 py-6 sm:flex-row sm:items-center">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
          {label}
        </p>
        <p className="font-display text-xl font-medium text-accent">
          {eventTitle}
        </p>
      </div>

      <div className="grid auto-cols-max grid-flow-col gap-5 text-center">
        {segments.map((seg) => (
          <div key={seg.label} className="flex flex-col items-center">
            <RollingNumber value={seg.value} minDigits={seg.minDigits} />
            <span className="mt-1.5 text-[11px] uppercase tracking-wider text-base-content/60">
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
