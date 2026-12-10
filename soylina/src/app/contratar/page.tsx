import type { Metadata } from "next";
import { getSiteProfile } from "@/lib/data/queries";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingSection } from "@/components/booking/BookingSection";

export const metadata: Metadata = {
  title: "Contratar Show",
  description:
    "Pedí disponibilidad y presupuesto para contratar a Lina Rivero en casamientos, eventos privados, restaurantes y corporativos.",
};

interface ContratarPageProps {
  searchParams: Promise<{ formato?: string }>;
}

export default async function ContratarPage({
  searchParams,
}: ContratarPageProps) {
  const [profile, params] = await Promise.all([getSiteProfile(), searchParams]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <BookingSection
          profile={profile}
          defaultFormat={params.formato}
          showFaq
        />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
