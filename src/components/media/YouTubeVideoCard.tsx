"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import type { MediaEmbedItem } from "@/types/content";

export function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

interface YouTubeVideoCardProps {
  item: MediaEmbedItem;
  playPrefix: string;
  autoPlayMuted?: boolean;
}

const THUMBNAIL_VARIANTS = [
  "maxresdefault.jpg",
  "sddefault.jpg",
  "hqdefault.jpg",
] as const;

export function YouTubeVideoCard({
  item,
  playPrefix,
  autoPlayMuted = false,
}: YouTubeVideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);
  const cardRef = useRef<HTMLElement | null>(null);
  const videoId = extractYouTubeId(item.url);

  const fallbackThumbnail = () => {
    setThumbIndex((prev) =>
      prev < THUMBNAIL_VARIANTS.length - 1 ? prev + 1 : prev
    );
  };

  useEffect(() => {
    if (!autoPlayMuted || !cardRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [autoPlayMuted]);

  if (!videoId) return null;

  const shouldEmbed = playing || (autoPlayMuted && isVisible);
  const embedSrc =
    autoPlayMuted && !playing
      ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0&playsinline=1`
      : `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;

  return (
    <article ref={cardRef} className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-base-200">
        {shouldEmbed ? (
          <iframe
            src={embedSrc}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative flex h-full w-full cursor-pointer items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/80"
            aria-label={`${playPrefix} ${item.title}`}
          >
            <Image
              key={THUMBNAIL_VARIANTS[thumbIndex]}
              src={`https://i.ytimg.com/vi/${videoId}/${THUMBNAIL_VARIANTS[thumbIndex]}`}
              alt={item.title}
              fill
              unoptimized
              onError={fallbackThumbnail}
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 120) {
                  fallbackThumbnail();
                }
              }}
              sizes="(max-width: 768px) 100vw, 50vw"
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
