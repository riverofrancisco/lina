import type { Metadata } from "next";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/url";
import { getSiteProfile } from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingSection } from "@/components/booking/BookingSection";

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return buildPageMetadata({
    path: "/contratar",
    title: dict.booking.page.metaTitle,
    description: dict.booking.page.metaDescription,
  });
}

interface ContratarPageProps {
  searchParams: Promise<{ evento?: string; formato?: string }>;
}

export default async function ContratarPage({
  searchParams,
}: ContratarPageProps) {
  const locale = DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const [profile, params] = await Promise.all([
    getSiteProfile(locale),
    searchParams,
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.booking.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <Navbar artistName={profile.artistName} dict={dict.navbar} />
      <main id="main-content" className="flex-1">
        <BookingSection
          profile={profile}
          dict={dict.booking}
          locale={locale}
          defaultEventType={params.evento}
          defaultFormat={params.formato}
          showFaq
          headingLevel="h1"
        />
      </main>
      <Footer profile={profile} dict={dict.footer} />
    </div>
  );
}
