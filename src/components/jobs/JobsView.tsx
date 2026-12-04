import Image from "next/image";
import { AccentBar } from "@/components/ui/AccentBar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { jobListings, jobsHero } from "@/content/jobs";

/**
 * Matches live WP /jobs/ — photo hero + terracotta overlay, stacked listings with logos.
 */
export function JobsView() {
  return (
    <>
      <section className="page-hero relative isolate overflow-hidden">
        <Image
          src={jobsHero.image.src}
          alt={jobsHero.image.alt}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="page-hero-overlay-brand absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex h-full max-w-[1100px] flex-col justify-end px-6 py-12 md:px-16 md:py-16">
          <h1 className="text-style-secondary leading-none text-text-inverse">
            {jobsHero.title}
          </h1>
          <p className="text-style-body mt-3 max-w-xl text-text-inverse">
            {jobsHero.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
        <div className="mx-auto flex max-w-[900px] flex-col gap-8">
          {jobListings.map((job) => (
            <article
              key={job.title}
              className="flex bg-surface"
            >
              <AccentBar orientation="vertical" />
              <div className="flex min-w-0 flex-1 flex-col gap-4 px-6 py-6 sm:flex-row sm:items-start">
                {job.logo ? (
                  <div className="relative mx-auto size-20 shrink-0 overflow-hidden rounded-full bg-secondary sm:mx-0">
                    <Image
                      src={job.logo}
                      alt={`${job.employer} logo`}
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase text-mpm-text md:text-3xl">
                    {job.title}
                  </h2>
                  <p className="mt-1 font-[family-name:var(--font-body)] font-medium text-primary">
                    {job.employer}
                  </p>
                  <p className="text-style-body mt-4 text-mpm-text">{job.body}</p>
                  {job.details?.length ? (
                    <ul className="text-style-body mt-3 list-disc space-y-1 pl-5 text-mpm-text">
                      {job.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ) : null}
                  {job.sections?.map((section) => (
                    <div key={section.title || section.items[0]} className="mt-4">
                      {section.title ? (
                        <p className="font-[family-name:var(--font-body)] font-bold text-mpm-text">
                          {section.title}
                        </p>
                      ) : null}
                      <ul className="text-style-body mt-2 list-disc space-y-1 pl-5 text-mpm-text">
                        {section.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {job.closing ? (
                    <p className="text-style-body mt-4 font-bold! text-mpm-text">
                      {job.closing}
                    </p>
                  ) : null}
                  <div className="mt-6">
                    <ButtonLink
                      href={job.cta.href}
                      {...(job.cta.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {job.cta.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
