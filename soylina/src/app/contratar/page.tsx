import type { Metadata } from "next";
import { DEFAULT_LOCALE, getDictionary } from "@/dictionaries";
import { getSiteProfile } from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingSection } from "@/components/booking/BookingSection";

export function generateMetadata(): Metadata {
  const dict = getDictionary(DEFAULT_LOCALE);
  return {
    title: dict.booking.page.metaTitle,
    description: dict.booking.page.metaDescription,
  };
}

interface ContratarPageProps {
  searchParams: Promise<{ formato?: string }>;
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

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar artistName={profile.artistName} dict={dict.navbar} />
      <main className="flex-1">
        <BookingSection
          profile={profile}
          dict={dict.booking}
          locale={locale}
          defaultFormat={params.formato}
          showFaq
        />
      </main>
      <Footer profile={profile} dict={dict.footer} />
    </div>
  );
}
