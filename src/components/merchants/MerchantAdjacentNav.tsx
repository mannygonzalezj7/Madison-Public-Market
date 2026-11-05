import Link from "next/link";
import {
  getAdjacentMerchants,
  getMerchantHref,
  type Merchant,
} from "@/content/merchants";

export function MerchantAdjacentNav({ slug }: { slug: string }) {
  const adjacent = getAdjacentMerchants(slug);
  if (!adjacent) return null;

  return (
    <nav
      aria-label="Nearby merchants"
      className="grid grid-cols-1 md:grid-cols-2"
    >
      <AdjacentLink
        direction="previous"
        merchant={adjacent.previous}
        className="bg-[#2a2a2a] hover:bg-accent"
      />
      <AdjacentLink
        direction="next"
        merchant={adjacent.next}
        className="bg-mpm-text hover:bg-accent"
      />
    </nav>
  );
}

function AdjacentLink({
  direction,
  merchant,
  className,
}: {
  direction: "previous" | "next";
  merchant: Merchant;
  className: string;
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={getMerchantHref(merchant.slug)}
      className={`group flex min-h-[120px] flex-col justify-center px-8 py-10 text-text-inverse transition md:min-h-[140px] md:px-12 ${
        isNext ? "items-end text-right" : "items-start text-left"
      } ${className}`}
    >
      <span className="font-[family-name:var(--font-body)] text-sm font-normal tracking-wide text-text-inverse/70 md:text-base">
        {isNext ? "Next" : "Previous"}
      </span>
      <span className="mt-2 flex max-w-[20ch] items-center gap-3 font-[family-name:var(--font-display)] text-[clamp(1.5rem,3.5vw,2.25rem)] uppercase leading-none tracking-wide">
        {!isNext ? (
          <span aria-hidden="true" className="text-xl opacity-80 md:text-2xl">
            ←
          </span>
        ) : null}
        <span className="min-w-0">{merchant.name}</span>
        {isNext ? (
          <span aria-hidden="true" className="text-xl opacity-80 md:text-2xl">
            →
          </span>
        ) : null}
      </span>
    </Link>
  );
}
