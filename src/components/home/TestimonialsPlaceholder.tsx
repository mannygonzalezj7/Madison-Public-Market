import type { Testimonial } from "@/lib/content/db-types";

/**
 * Future testimonials section.
 * - Empty / unpublished: quiet coming-soon placeholder
 * - Published rows from Supabase: simple quote list (design polish later)
 */
export function TestimonialsPlaceholder({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) {
    return (
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="bg-surface px-6 py-14 md:px-16 md:py-16"
      >
        <div className="mx-auto max-w-[720px] text-center">
          <h2
            id="testimonials-heading"
            className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] uppercase leading-none text-mpm-text"
          >
            Community Stories
          </h2>
          <p className="mt-4 font-[family-name:var(--font-body)] text-base leading-relaxed text-neutral-brown md:text-lg">
            Visitor and merchant testimonials are coming soon. Check back as we
            gather stories from the Madison Public Market community.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-surface px-6 py-14 md:px-16 md:py-16"
    >
      <div className="mx-auto max-w-[960px]">
        <h2
          id="testimonials-heading"
          className="text-center font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.75rem)] uppercase leading-none text-mpm-text"
        >
          Community Stories
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.id}>
              <blockquote className="border-l-[length:var(--mpm-accent-thickness)] border-accent pl-5">
                <p className="font-[family-name:var(--font-body)] text-base leading-relaxed text-mpm-text md:text-lg">
                  “{item.quote}”
                </p>
                <footer className="mt-3 font-[family-name:var(--font-body)] text-sm font-medium text-neutral-brown">
                  — {item.attribution}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
