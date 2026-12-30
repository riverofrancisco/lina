"use client";

import { useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import type {
  GalleryItem,
  MediaCategory,
  MediaEmbedItem,
} from "@/types/content";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { YouTubeVideoCard } from "@/components/media/YouTubeVideoCard";

interface GalleryExperienceProps {
  photos: GalleryItem[];
  videos: MediaEmbedItem[];
  youtubeChannelUrl: string;
  dict: Dictionary["gallery"];
  playPrefix: string;
}

export function GalleryExperience({
  photos,
  videos,
  youtubeChannelUrl,
  dict,
  playPrefix,
}: GalleryExperienceProps) {
  const [section, setSection] = useState<"photos" | "videos">("photos");
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<
    MediaCategory | "todos"
  >("todos");

  const youtubeVideos = videos.filter((v) => v.platform === "youtube");
  const availableVideoCategories = Array.from(
    new Set(youtubeVideos.map((v) => v.category))
  );

  const filteredVideos =
    selectedVideoCategory === "todos"
      ? youtubeVideos
      : youtubeVideos.filter((v) => v.category === selectedVideoCategory);

  return (
    <div className="space-y-10">
      {/* Tabs principales: Fotografías | Videos y entrevistas */}
      <div
        role="tablist"
        aria-label={dict.videoTab.tabsAriaLabel}
        className="flex gap-8 border-b border-base-content/15 text-base"
      >
        <button
          id="gallery-section-photos"
          type="button"
          role="tab"
          aria-selected={section === "photos"}
          aria-controls="gallery-panel-photos"
          onClick={() => setSection("photos")}
          className={`-mb-px cursor-pointer border-b-2 pb-3 font-display text-lg font-medium transition-colors ${
            section === "photos"
              ? "border-secondary text-accent"
              : "border-transparent text-base-content/55 hover:text-base-content"
          }`}
        >
          {dict.videoTab.photosTab}
        </button>

        <button
          id="gallery-section-videos"
          type="button"
          role="tab"
          aria-selected={section === "videos"}
          aria-controls="gallery-panel-videos"
          onClick={() => setSection("videos")}
          className={`-mb-px cursor-pointer border-b-2 pb-3 font-display text-lg font-medium transition-colors ${
            section === "videos"
              ? "border-secondary text-accent"
              : "border-transparent text-base-content/55 hover:text-base-content"
          }`}
        >
          {dict.videoTab.videosTab}
        </button>
      </div>

      {section === "photos" ? (
        <div
          id="gallery-panel-photos"
          role="tabpanel"
          aria-labelledby="gallery-section-photos"
        >
          <GalleryGrid items={photos} dict={dict} showFilters />
        </div>
      ) : (
        <div
          id="gallery-panel-videos"
          role="tabpanel"
          aria-labelledby="gallery-section-videos"
          className="space-y-8"
        >
          {availableVideoCategories.length > 1 && (
            <div
              role="tablist"
              aria-label={dict.videoTab.filterAriaLabel}
              className="flex flex-wrap gap-6 border-b border-base-content/10 text-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedVideoCategory === "todos"}
                onClick={() => setSelectedVideoCategory("todos")}
                className={`-mb-px cursor-pointer border-b-2 pb-2.5 font-medium transition-colors ${
                  selectedVideoCategory === "todos"
                    ? "border-secondary text-accent"
                    : "border-transparent text-base-content/55 hover:text-base-content"
                }`}
              >
                {dict.videoTab.allCategories}
              </button>
              {availableVideoCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedVideoCategory === cat}
                  onClick={() => setSelectedVideoCategory(cat)}
                  className={`-mb-px cursor-pointer border-b-2 pb-2.5 font-medium transition-colors ${
                    selectedVideoCategory === cat
                      ? "border-secondary text-accent"
                      : "border-transparent text-base-content/55 hover:text-base-content"
                  }`}
                >
                  {dict.videoTab.categories[cat]}
                </button>
              ))}
            </div>
          )}

          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredVideos.map((video) => (
                <YouTubeVideoCard
                  key={video.id}
                  item={video}
                  playPrefix={playPrefix}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-base-content/65">
              {dict.videoTab.emptyMessage}
            </p>
          )}

          <div className="border-t border-base-content/10 pt-5">
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-secondary"
            >
              {dict.videoTab.youtubeCta}
              <IconArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
