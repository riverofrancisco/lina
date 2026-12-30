import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import {
  getEvents,
  getGalleryItems,
  getMediaEmbeds,
  getServices,
  getSiteProfile,
  getTestimonials,
} from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CredentialsStrip } from "@/components/home/CredentialsStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { MusicShowcaseSection } from "@/components/home/MusicShowcaseSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SmartEventsSection } from "@/components/home/SmartEventsSection";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BookingSection } from "@/components/booking/BookingSection";

export const revalidate = 300;

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return buildPageMetadata({
    path: "/",
    description: dict.meta.description,
    ogTitle: dict.meta.ogTitle,
    ogDescription: dict.meta.ogDescription,
  });
}

export default async function HomePage() {
  const locale = DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const [profile, services, mediaEmbeds, eventsData, galleryItems, testimonials] =
    await Promise.all([
      getSiteProfile(locale),
      getServices(locale),
      getMediaEmbeds(locale),
      getEvents(locale),
      getGalleryItems({ onlyHome: true, locale }),
      getTestimonials(locale),
    ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar artistName={profile.artistName} dict={dict.navbar} />
      <main id="main-content" className="flex-1">
        <HeroSection profile={profile} dict={dict.hero} />
        <CredentialsStrip
          spotifyUrl={profile.socialLinks.spotifySolo}
          dict={dict.credentials}
        />
        <ServicesSection
          services={services}
          dict={dict.services}
          bookingFormDict={dict.booking.form}
        />
        <MusicShowcaseSection
          profile={profile}
          mediaEmbeds={mediaEmbeds}
          dict={dict.music}
        />
        <AboutSection profile={profile} dict={dict.about} />
        <SmartEventsSection
          upcoming={eventsData.upcoming}
          locale={dict.locale}
          dict={dict.events}
        />

        <section id="galeria" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                  {dict.gallery.homeEyebrow}
                </p>
                <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
                  {dict.gallery.homeTitle}
                </h2>
              </div>
              <Link
                href="/galeria"
                className="inline-flex items-center gap-1 text-sm text-base-content/70 hover:text-accent"
              >
                {dict.gallery.viewAll}
                <IconArrowRight size={15} />
              </Link>
            </div>

            <GalleryGrid
              items={galleryItems.slice(0, 6)}
              dict={dict.gallery}
              showFilters={false}
            />
          </div>
        </section>

        <TestimonialsSection
          testimonials={testimonials}
          ariaLabel={dict.testimonials.sectionAriaLabel}
        />
        <BookingSection
          profile={profile}
          dict={dict.booking}
          locale={locale}
          showFaq={false}
        />
      </main>
      <Footer profile={profile} dict={dict.footer} />
    </div>
  );
}
