import { newsletter } from "@/content/about";

/**
 * Sitewide newsletter band. Every page links out to Mailchimp
 * with the same Sign Up button.
 */
const monthlyBody =
  "Sign up below to be updated on our progress bringing you Madison's first Public Market. We only send an email when there is exciting news to share (typically once per month).";

const buttonClassName =
  "text-style-nav inline-flex min-h-[56px] items-center justify-center border-[5px] border-accent bg-secondary px-12 py-3 text-accent uppercase shadow-[0_4px_8px_rgba(0,0,0,0.2)] transition hover:brightness-95";

export function NewsletterSection({
  variant = "weekly",
}: {
  variant?: "weekly" | "monthly" | "monthly-button" | "monthly-form";
}) {
  const body = variant === "weekly" ? newsletter.body : monthlyBody;

  return (
    <section
      className="px-6 py-12 md:px-16 md:py-16"
      style={{
        backgroundImage:
          "linear-gradient(105deg, #597f71 0%, #c46a28 72%, #b4532a 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 text-center">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,4.85rem)] uppercase leading-none text-text-inverse">
          {newsletter.title}
        </h2>
        <p className="text-style-body max-w-xl text-text-inverse">{body}</p>
        {variant === "monthly-form" ? (
          <form
            action="https://madisonpublicmarket.us16.list-manage.com/subscribe/post"
            method="post"
            target="_blank"
            className="flex w-full max-w-xl flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <input type="hidden" name="u" value="71c8845bf026d94e438db1633" />
            <input type="hidden" name="id" value="6ca8d6dc55" />
            <label htmlFor="leadership-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="leadership-newsletter-email"
              type="email"
              name="MERGE0"
              required
              maxLength={254}
              autoComplete="email"
              inputMode="email"
              placeholder="Enter Your Email"
              className="min-h-[56px] flex-1 border-[5px] border-accent bg-secondary px-4 text-left font-[family-name:var(--font-body)] text-base text-mpm-text outline-none placeholder:text-mpm-text/70"
            />
            <button type="submit" className={buttonClassName}>
              Subscribe
            </button>
          </form>
        ) : (
          <a
            href={newsletter.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName}
          >
            {newsletter.ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}
