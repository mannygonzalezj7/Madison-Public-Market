"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { staff } from "@/content/leadership";

/**
 * Portraits fill the tallest bio column height, then every card uses that height.
 */
export function LeadershipStaffSection() {
  const bioRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [photoHeight, setPhotoHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const heights = bioRefs.current.map(
        (el) => el?.getBoundingClientRect().height ?? 0,
      );
      const tallest = Math.max(...heights, 0);
      if (tallest > 0) {
        setPhotoHeight(Math.ceil(tallest));
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    for (const el of bioRefs.current) {
      if (el) observer.observe(el);
    }
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="bg-surface px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-center font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.25rem)] uppercase leading-none text-mpm-text">
          Our Leadership
        </h2>
        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
          {staff.map((person, index) => (
            <article key={person.name}>
              <div className="flex items-stretch gap-3 md:gap-4">
                <div
                  className="relative w-[38%] max-w-[220px] shrink-0 overflow-hidden bg-secondary"
                  style={{
                    height: photoHeight ?? undefined,
                    minHeight: photoHeight ? undefined : "17.5rem",
                  }}
                >
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    className="object-cover object-top"
                    sizes="220px"
                  />
                </div>
                <span
                  className={`w-[6px] shrink-0 self-stretch md:w-[8px] ${
                    person.accent === "accent" ? "bg-accent" : "bg-primary"
                  }`}
                  aria-hidden="true"
                />
                <div
                  ref={(el) => {
                    bioRefs.current[index] = el;
                  }}
                  className="min-w-0 flex-1 space-y-3"
                >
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
