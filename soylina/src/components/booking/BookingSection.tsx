import { IconBrandWhatsapp, IconMail } from "@tabler/icons-react";
import type { Dictionary, Locale } from "@/dictionaries";
import type { SiteProfile } from "@/types/content";
import { BookingForm } from "@/components/booking/BookingForm";

interface BookingSectionProps {
  profile: SiteProfile;
  dict: Dictionary["booking"];
  locale: Locale;
  defaultEventType?: string;
  defaultFormat?: string;
  showFaq?: boolean;
  headingLevel?: "h1" | "h2";
}

export function BookingSection({
  profile,
  dict,
  locale,
  defaultEventType,
  defaultFormat,
  showFaq = false,
  headingLevel = "h2",
}: BookingSectionProps) {
  const HeadingTag = headingLevel;
  const directWa = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
    dict.whatsappPrefill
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
                {dict.eyebrow}
              </p>
              <HeadingTag className="font-display text-3xl font-medium text-accent sm:text-4xl">
                {dict.title}
              </HeadingTag>
              <p className="text-sm leading-relaxed text-base-content/70 sm:text-base">
                {dict.subtitle}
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
                  {dict.faqHeading}
                </p>
                {dict.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="collapse collapse-plus rounded-none border-b border-base-content/10"
                  >
                    <summary className="collapse-title cursor-pointer px-0 text-sm font-medium text-accent">
                      {faq.question}
                    </summary>
                    <div className="collapse-content px-0 text-sm text-base-content/70">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <BookingForm
              dict={dict.form}
              locale={locale}
              defaultEventType={defaultEventType}
              defaultFormat={defaultFormat}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
