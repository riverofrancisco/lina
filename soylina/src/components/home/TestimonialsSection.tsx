import type { TestimonialItem } from "@/types/content";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  ariaLabel: string;
}

export function TestimonialsSection({
  testimonials,
  ariaLabel,
}: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel}
      className="border-t border-base-content/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between gap-5 border-t border-base-content/15 pt-5"
            >
              <p className="font-display text-lg leading-relaxed text-base-content/90">
                “{item.quote}”
              </p>
              <footer className="text-xs text-base-content/55">
                <span className="font-medium text-accent">
                  {item.authorName}
                </span>{" "}
                · {item.eventContext}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
