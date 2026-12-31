"use client";

import { useState } from "react";
import Image from "next/image";
import { IconArrowUpRight, IconBrandSpotify } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type { MediaEmbedItem, SiteProfile } from "@/types/content";
import { SITE_CONFIG } from "@/lib/data/defaults";
import { isSafeSpotifyEmbedUrl } from "@/lib/url";
import { YouTubeVideoCard } from "@/components/media/YouTubeVideoCard";

interface MusicShowcaseSectionProps {
  profile: SiteProfile;
  mediaEmbeds: MediaEmbedItem[];
  dict: Dictionary["music"];
}

export function MusicShowcaseSection({
  profile,
  mediaEmbeds,
  dict,
}: MusicShowcaseSectionProps) {
  const [activeTab, setActiveTab] = useState<"solista" | "banda">("solista");

  const soloYoutubeEmbeds = mediaEmbeds.filter(
    (m) => m.platform === "youtube" && m.category !== "banda"
  );
  const bandYoutubeEmbeds = mediaEmbeds.filter(
    (m) => m.platform === "youtube" && m.category === "banda"
  );
  const spotifyEmbed = mediaEmbeds.find((m) => m.platform === "spotify");
  const spotifyIframeUrl = isSafeSpotifyEmbedUrl(spotifyEmbed?.url)
    ? spotifyEmbed.url
    : SITE_CONFIG.spotifyEmbedUrl;
  const bandYoutubeUrl =
    profile.socialLinks.youtubeBand || profile.socialLinks.youtube;

  const tabs = [
    { id: "solista", label: dict.tabs.solo },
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
                id={`music-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`music-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`-mb-px cursor-pointer border-b-2 pb-2.5 font-medium transition-colors ${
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
          {activeTab === "solista" && (
            <div
              id="music-panel-solista"
              role="tabpanel"
              aria-labelledby="music-tab-solista"
              className="space-y-10"
            >
              <div className="space-y-6">
                <div
                  className={`grid grid-cols-1 gap-8 ${
                    soloYoutubeEmbeds.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-3"
                  }`}
                >
                  {soloYoutubeEmbeds.map((video) => (
                    <YouTubeVideoCard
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

              <div className="grid grid-cols-1 items-center gap-6 rounded-xl border border-base-content/10 bg-base-100/60 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8">
                <div className="overflow-hidden rounded-xl lg:col-span-7">
                  <iframe
                    title={dict.spotifyIframeTitle}
                    src={spotifyIframeUrl}
                    width="100%"
                    height="152"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="block rounded-xl"
                  />
                </div>
                <div className="space-y-3 lg:col-span-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                    <IconBrandSpotify size={15} />
                    {dict.spotifyEyebrow}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-base-content">
                    {dict.spotifyHeading}
                  </h3>
                  <blockquote className="border-l-2 border-secondary/50 pl-3 font-display text-sm italic leading-relaxed text-accent/90">
                    “{dict.spotifyQuote}”
                  </blockquote>
                  <p className="text-sm leading-relaxed text-base-content/70">
                    {dict.spotifyDescription}
                  </p>
                  <div className="pt-1">
                    <a
                      href={profile.socialLinks.spotifySolo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm border-base-content/20 font-medium text-accent hover:border-secondary hover:bg-secondary/10 hover:text-accent"
                    >
                      <IconBrandSpotify size={16} />
                      {dict.spotifyCta}
                      <IconArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "banda" && (
            <div
              id="music-panel-banda"
              role="tabpanel"
              aria-labelledby="music-tab-banda"
              className="space-y-10"
            >
              {bandYoutubeEmbeds.length > 0 ? (
                <div
                  className={`grid grid-cols-1 gap-8 ${
                    bandYoutubeEmbeds.length === 1
                      ? "md:grid-cols-1 max-w-2xl"
                      : "md:grid-cols-2"
                  }`}
                >
                  {bandYoutubeEmbeds.map((video) => (
                    <YouTubeVideoCard
                      key={video.id}
                      item={video}
                      playPrefix={dict.playVideoPrefix}
                    />
                  ))}
                </div>
              ) : (
                <div className="relative aspect-[16/9] max-w-2xl overflow-hidden rounded-xl bg-base-200">
                  <Image
                    src={SITE_CONFIG.bandImage}
                    alt={dict.bandImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 672px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex flex-col justify-between gap-6 rounded-xl border border-base-content/10 bg-base-100/60 p-5 sm:p-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                    {dict.bandEyebrow}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-base-content">
                    {dict.bandHeading}
                  </h3>
                  <p className="text-sm leading-relaxed text-base-content/70">
                    {dict.bandDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {profile.socialLinks.spotifyBand && (
                    <a
                      href={profile.socialLinks.spotifyBand}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm border-base-content/20 font-medium text-accent hover:border-secondary hover:bg-secondary/10 hover:text-accent"
                    >
                      <IconBrandSpotify size={16} />
                      {dict.bandSpotifyCta}
                      <IconArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href={bandYoutubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm font-medium text-base-content/75 hover:text-accent"
                  >
                    {dict.bandVideosCta}
                    <IconArrowUpRight size={15} />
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
