import Image from "next/image";
import { staff } from "@/content/leadership";

/**
 * Portraits keep a 2:3 frame so they are not stretched to the bio height.
 */
export function LeadershipStaffSection() {
  return (
    <section className="bg-surface px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-center font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] uppercase leading-none text-mpm-text">
          Our Leadership
        </h2>
        <div className="mx-auto mt-12 grid max-w-[1000px] gap-14">
          {staff.map((person) => (
            <article key={person.name}>
              <div className="flex items-start gap-4 md:gap-6">
                <div className="relative aspect-[2/3] w-[46%] max-w-[280px] shrink-0 overflow-hidden bg-secondary">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    className="object-cover object-center"
                    sizes="240px"
                  />
                </div>
                <span
                  className={`mt-1 w-[8px] shrink-0 self-stretch ${
                    person.accent === "accent" ? "bg-accent" : "bg-primary"
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1 space-y-3">
                  {person.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 36)}
                      className="font-[family-name:var(--font-body)] text-base leading-relaxed text-mpm-text md:text-lg"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl uppercase leading-tight text-mpm-text md:text-2xl">
                {person.name}, {person.role}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
