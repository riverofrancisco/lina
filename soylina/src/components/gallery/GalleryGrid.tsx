"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  IconChevronLeft,
  IconChevronRight,
  IconX,
} from "@tabler/icons-react";
import type { GalleryCategory, GalleryItem } from "@/types/content";

interface GalleryGridProps {
  items: GalleryItem[];
  showFilters?: boolean;
}

const CATEGORY_LABELS: Record<GalleryCategory | "todas", string> = {
  todas: "Todas",
  eventos: "Eventos",
  tv: "TV",
  "en-vivo": "En Vivo",
  banda: "Que Nos Queda",
  calle: "Calle Corrientes",
};

export function GalleryGrid({ items, showFilters = true }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    GalleryCategory | "todas"
  >("todas");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const availableCategories = Array.from(
    new Set(items.map((item) => item.category))
  );

  const filteredItems =
    selectedCategory === "todas"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActiveIndex(null);
  };

  const showPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) =>
      prev === null ? null : prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((prev) =>
      prev === null ? null : prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const currentItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  return (
    <div className="space-y-8">
      {showFilters && availableCategories.length > 1 && (
        <div
          className="flex flex-wrap gap-6 border-b border-base-content/10 text-sm"
          role="tablist"
          aria-label="Filtrar galería"
        >
          {(["todas", ...availableCategories] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`-mb-px border-b-2 pb-2.5 font-medium transition-colors ${
                selectedCategory === cat
                  ? "border-secondary text-accent"
                  : "border-transparent text-base-content/55 hover:text-base-content"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-base-200 focus:outline-none focus:ring-2 focus:ring-secondary"
            aria-label={`Ampliar: ${item.altText}`}
          >
            <Image
              src={item.src}
              alt={item.altText}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="modal bg-black/90 backdrop-blur-sm"
        onClose={() => setActiveIndex(null)}
      >
        <div className="modal-box relative max-w-4xl border border-base-content/10 bg-base-100 p-3 sm:p-4">
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Cerrar"
            className="btn btn-circle btn-ghost btn-sm absolute right-3 top-3 z-20 bg-base-100/75"
          >
            <IconX size={18} />
          </button>

          {currentItem && (
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-black">
                <Image
                  src={currentItem.src}
                  alt={currentItem.altText}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Anterior"
                      className="btn btn-circle btn-ghost btn-sm sm:btn-md absolute left-2 top-1/2 -translate-y-1/2 bg-base-100/70"
                    >
                      <IconChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Siguiente"
                      className="btn btn-circle btn-ghost btn-sm sm:btn-md absolute right-2 top-1/2 -translate-y-1/2 bg-base-100/70"
                    >
                      <IconChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 px-1 text-xs text-base-content/70">
                <p>{currentItem.altText}</p>
                <span>
                  {(activeIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          )}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit">Cerrar</button>
        </form>
      </dialog>
    </div>
  );
}
