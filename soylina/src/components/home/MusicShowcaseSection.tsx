"use client";

import { useState } from "react";
import Image from "next/image";
import { IconArrowUpRight, IconPlayerPlayFilled } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { MediaEmbedItem, SiteProfile } from "@/types/content";
import { SITE_CONFIG } from "@/lib/data/defaults";

interface MusicShowcaseSectionProps {
  profile: SiteProfile;
  mediaEmbeds: MediaEmbedItem[];
  dict: Dictionary["music"];
}

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function YouTubeFacade({
  item,
  playPrefix,
}: {
  item: MediaEmbedItem;
  playPrefix: string;
}) {
  const [playing, setPlaying] = useState(false);
  const videoId = extractYouTubeId(item.url);

  if (!videoId) return null;

  return (
    <article className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-base-200">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative flex h-full w-full items-center justify-center focus:outline-none"
            aria-label={`${playPrefix} ${item.title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/20" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-content transition-transform group-hover:scale-110">
              <IconPlayerPlayFilled size={20} />
            </span>
          </button>
        )}
      </div>
      <div>
        <h3 className="font-display text-lg font-medium text-base-content">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-xs text-base-content/60">{item.subtitle}</p>
        )}
      </div>
    </article>
  );
}

export function MusicShowcaseSection({
  profile,
  mediaEmbeds,
  dict,
}: MusicShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<"videos" | "spotify" | "banda">(
    "videos"
  );

  const youtubeEmbeds = mediaEmbeds.filter((m) => m.platform === "youtube");
  const spotifyEmbed = mediaEmbeds.find((m) => m.platform === "spotify");
  const spotifyIframeUrl = spotifyEmbed?.url || SITE_CONFIG.spotifyEmbedUrl;

  const tabs = [
    { id: "videos", label: dict.tabs.videos },
    { id: "spotify", label: dict.tabs.spotify },
    { id: "banda", label: dict.tabs.band },
  ] as const;

  return (
    <section
      id="musica"
      className="scroll-mt-20 border-y border-base-content/10 bg-base-200/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
              {dict.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
              {dict.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={dict.tablistAria}
            className="flex gap-6 border-b border-base-content/10 text-sm"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`-mb-px border-b-2 pb-2.5 font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-secondary text-accent"
                    : "border-transparent text-base-content/55 hover:text-base-content"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          {activeTab === "videos" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {youtubeEmbeds.map((video) => (
                  <YouTubeFacade
                    key={video.id}
                    item={video}
                    playPrefix={dict.playVideoPrefix}
                  />
                ))}
              </div>
              <a
                href={profile.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-secondary"
              >
                {dict.youtubeChannelCta}
                <IconArrowUpRight size={16} />
              </a>
            </div>
          )}

          {activeTab === "spotify" && (
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl lg:col-span-7">
                <iframe
                  title={dict.spotifyIframeTitle}
                  src={spotifyIframeUrl}
                  width="100%"
                  height="352"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-4 lg:col-span-5">
                <h3 className="font-display text-2xl font-medium text-base-content">
                  {dict.spotifyHeading}
                </h3>
                <p className="text-sm leading-relaxed text-base-content/75">
                  {dict.spotifyDescription}
                </p>
                <a
                  href={profile.socialLinks.spotifySolo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-secondary"
                >
                  {dict.spotifyCta}
                  <IconArrowUpRight size={16} />
                </a>
              </div>
            </div>
          )}

          {activeTab === "banda" && (
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-base-200 lg:col-span-6">
                <Image
                  src={SITE_CONFIG.bandImage}
                  alt={dict.bandImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 lg:col-span-6">
                <h3 className="font-display text-2xl font-medium text-base-content">
                  {dict.bandHeading}
                </h3>
                <p className="text-sm leading-relaxed text-base-content/75">
                  {dict.bandDescription}
                </p>
                <div className="flex flex-wrap gap-5">
                  {profile.socialLinks.spotifyBand && (
                    <a
                      href={profile.socialLinks.spotifyBand}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-secondary"
                    >
                      {dict.bandSpotifyCta}
                      <IconArrowUpRight size={16} />
                    </a>
                  )}
                  <a
                    href={profile.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-base-content/70 transition-colors hover:text-secondary"
                  >
                    {dict.bandVideosCta}
                    <IconArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
