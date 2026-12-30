import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import {
  getGalleryItems,
  getMediaEmbeds,
  getSiteProfile,
} from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return buildPageMetadata({
    path: "/galeria",
    title: dict.gallery.page.metaTitle,
    description: dict.gallery.page.metaDescription,
  });
}

export default async function GaleriaPage() {
  const locale = DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const pageCopy = dict.gallery.page;

  const [profile, galleryItems, mediaEmbeds] = await Promise.all([
    getSiteProfile(locale),
    getGalleryItems({ locale }),
    getMediaEmbeds(locale),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar artistName={profile.artistName} dict={dict.navbar} />
      <main id="main-content" className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                {pageCopy.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-medium text-accent sm:text-5xl">
                {pageCopy.title}
              </h1>
            </div>
            <Link href="/contratar" className="btn btn-primary btn-sm w-fit px-5">
              {pageCopy.cta}
            </Link>
          </div>

          <GalleryExperience
            photos={galleryItems}
            videos={mediaEmbeds}
            youtubeChannelUrl={profile.socialLinks.youtube}
            dict={dict.gallery}
            playPrefix={dict.music.playVideoPrefix}
          />
        </div>
      </main>
      <Footer profile={profile} dict={dict.footer} />
    </div>
  );
}
