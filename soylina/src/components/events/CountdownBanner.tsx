"use client";

import { useEffect, useState } from "react";

interface CountdownBannerProps {
  targetDate: string;
  eventTitle: string;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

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

export function CountdownBanner({
  targetDate,
  eventTitle,
}: CountdownBannerProps) {
  const [remaining, setRemaining] = useState<TimeParts | null>(null);

  useEffect(() => {
    setRemaining(getTimeRemaining(targetDate));
    const interval = setInterval(() => {
      setRemaining(getTimeRemaining(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!remaining) return null;

  const segments = [
    { value: remaining.days, label: "Días" },
    { value: remaining.hours, label: "Hs" },
    { value: remaining.minutes, label: "Min" },
    { value: remaining.seconds, label: "Seg" },
  ];

  return (
    <div className="flex flex-col items-start justify-between gap-4 border-y border-base-content/10 py-6 sm:flex-row sm:items-center">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
          Próxima fecha
        </p>
        <p className="font-display text-xl font-medium text-accent">
          {eventTitle}
        </p>
      </div>

      <div className="flex gap-5 text-center">
        {segments.map((seg) => (
          <div key={seg.label}>
            <p className="font-mono text-2xl font-semibold text-base-content">
              {String(seg.value).padStart(2, "0")}
            </p>
            <p className="text-[11px] uppercase tracking-wider text-base-content/55">
              {seg.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
