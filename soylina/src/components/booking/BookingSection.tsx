import {
  IconBrandWhatsapp,
  IconMail,
} from "@tabler/icons-react";
import { BOOKING_FAQS } from "@/lib/data/defaults";
import type { SiteProfile } from "@/types/content";
import { BookingForm } from "@/components/booking/BookingForm";

interface BookingSectionProps {
  profile: SiteProfile;
  defaultFormat?: string;
  showFaq?: boolean;
}

export function BookingSection({
  profile,
  defaultFormat,
  showFaq = false,
}: BookingSectionProps) {
  const directWa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    "Hola Lina! Quiero consultar disponibilidad para un evento."
  )}`;

  return (
    <section
      id="contratar"
      className="scroll-mt-20 border-t border-base-content/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-secondary">
                Contrataciones
              </p>
              <h2 className="font-display text-3xl font-medium text-accent sm:text-4xl">
                Consultá disponibilidad para tu fecha
              </h2>
              <p className="text-sm leading-relaxed text-base-content/70 sm:text-base">
                Escribinos con los datos de tu evento y te respondemos en menos
                de 24 hs con una propuesta a medida.
              </p>
            </div>

            <div className="space-y-3 border-t border-base-content/10 pt-6 text-sm">
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-base-content/85 transition-colors hover:text-secondary"
              >
                <IconBrandWhatsapp size={18} className="text-secondary" />
                <span>{profile.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 text-base-content/85 transition-colors hover:text-secondary"
              >
                <IconMail size={18} className="text-secondary" />
                <span>{profile.email}</span>
              </a>
            </div>

            {showFaq && (
              <div className="space-y-2 border-t border-base-content/10 pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-base-content/55">
                  Preguntas frecuentes
                </p>
                {BOOKING_FAQS.map((faq) => (
                  <div
                    key={faq.question}
                    className="collapse collapse-plus border-b border-base-content/10 rounded-none"
                  >
                    <input type="radio" name="booking-faq" />
                    <div className="collapse-title px-0 text-sm font-medium text-accent">
                      {faq.question}
                    </div>
                    <div className="collapse-content px-0 text-sm text-base-content/70">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <BookingForm defaultFormat={defaultFormat} />
          </div>
        </div>
      </div>
    </section>
  );
}
