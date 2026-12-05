"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getMerchantHref, type Merchant } from "@/content/merchants";
import {
  SEARCH_QUERY_MAX_LENGTH,
  sanitizeSearchQuery,
} from "@/lib/sanitize-input";

type DirectoryFilter = "all" | "food" | "retail";

const filters: { id: DirectoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "retail", label: "Retail" },
];

function splitDirectoryGroups(merchants: Merchant[]) {
  const food = merchants.filter((merchant) =>
    merchant.categories.some(
      (category) => category === "food" || category === "bar",
    ),
  );
  const retail = merchants.filter(
    (merchant) =>
      !merchant.categories.some(
        (category) => category === "food" || category === "bar",
      ),
  );
  return { food, retail };
}

export function MerchantsDirectorySection({
  merchants,
}: {
  merchants: Merchant[];
}) {
  const [filter, setFilter] = useState<DirectoryFilter>("all");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visibleMerchants = query
    ? merchants.filter((merchant) =>
        merchant.name.toLowerCase().includes(query),
      )
    : merchants;
  const { food, retail } = splitDirectoryGroups(visibleMerchants);
  const groups = [
    filter === "retail" ? null : { title: "Food Merchants", merchants: food },
    filter === "food" ? null : { title: "Retail Merchants", merchants: retail },
  ].filter((group): group is { title: string; merchants: Merchant[] } =>
    Boolean(group && group.merchants.length),
  );

  return (
    <section className="bg-secondary px-6 pb-12 pt-6 md:px-16 md:pb-16 md:pt-8">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 md:gap-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Search merchants</span>
            <input
              type="search"
              value={search}
              maxLength={SEARCH_QUERY_MAX_LENGTH}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              onChange={(event) =>
                setSearch(sanitizeSearchQuery(event.target.value))
              }
              placeholder="Search merchants"
              className="h-full w-full border border-mpm-text/25 bg-white px-4 py-3 font-[family-name:var(--font-body)] text-lg text-mpm-text placeholder:text-mpm-text/50 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-primary"
            />
          </label>
          <div
            className="flex shrink-0 gap-3"
            role="group"
            aria-label="Filter merchants"
          >
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex items-center justify-center px-9 py-3 font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-text-inverse transition hover:brightness-95 ${
                    active ? "bg-accent" : "bg-primary"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
        {groups.length === 0 ? (
          <p className="font-[family-name:var(--font-body)] text-lg text-mpm-text">
            No merchants match that search.
          </p>
        ) : null}
        {groups.map((group) => (
          <MerchantGroup
            key={group.title}
            title={group.title}
            merchants={group.merchants}
          />
        ))}
      </div>
    </section>
  );
}

function MerchantGroup({
  title,
  merchants,
}: {
  title: string;
  merchants: Merchant[];
}) {
  if (!merchants.length) return null;

  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.5rem)] uppercase leading-none text-primary">
        {title}
      </h2>
      <ul className="mt-10 flex flex-col gap-16 md:gap-28">
        {merchants.map((merchant) => (
          <li key={merchant.slug}>
            <OrgMerchantRow merchant={merchant} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function OrgMerchantRow({ merchant }: { merchant: Merchant }) {
  const href = getMerchantHref(merchant.slug);
  const hours = merchant.directoryHours ?? [];

  return (
    <article className="grid items-center gap-8 py-4 sm:grid-cols-[minmax(280px,42%)_1fr] sm:gap-12 md:gap-16">
      <Link
        href={href}
        className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden"
      >
        <Image
          src={merchant.image.src}
          alt={merchant.image.alt}
          fill
          className="object-contain"
          sizes="300px"
        />
      </Link>

      <div className="flex min-w-0 flex-col">
        <h3 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,4rem)] leading-none uppercase text-primary">
          <Link href={href} className="hover:brightness-95">
            {merchant.name}
          </Link>
        </h3>

        {hours.length > 0 ? (
          <div className="mt-4 space-y-3">
            {hours.map((line) => (
              <HoursLine key={line} line={line} />
            ))}
          </div>
        ) : null}

        <Link
          href={href}
          className="mt-6 flex w-full items-center justify-center bg-accent px-6 py-3 font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-text-inverse transition hover:brightness-95 md:text-xl"
        >
          Learn More
        </Link>
      </div>
    </article>
  );
}

function HoursLine({ line }: { line: string }) {
  const colon = line.indexOf(":");
  if (colon === -1) {
    return (
      <p className="font-[family-name:var(--font-body)] text-base text-mpm-text md:text-lg">
        {line}
      </p>
    );
  }

  const label = line.slice(0, colon + 1);
  const times = line.slice(colon + 1).trim();

  return (
    <p className="font-[family-name:var(--font-body)] text-base leading-snug text-mpm-text md:text-lg">
      <span className="font-bold">{label}</span>
      <br />
      {times}
    </p>
  );
}
