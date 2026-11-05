import Link from "next/link";
import { getMerchantHref, type Merchant } from "@/content/merchants";

export function MerchantAdjacentNav({
  previous,
  next,
}: {
  previous: Merchant;
  next: Merchant;
}) {
  return (
    <nav
      aria-label="Nearby merchants"
      className="grid grid-cols-1 md:grid-cols-2"
    >
      <AdjacentLink
        direction="previous"
        merchant={previous}
        className="bg-[#2a2a2a] hover:bg-accent"
      />
      <AdjacentLink
        direction="next"
        merchant={next}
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
      className={`flex min-h-[5.5rem] items-center gap-4 px-6 py-5 text-text-inverse transition md:px-10 ${
        isNext ? "justify-end text-right" : "justify-start text-left"
      } ${className}`}
    >
      {!isNext ? (
        <span aria-hidden="true" className="text-2xl leading-none">
          ←
        </span>
      ) : null}
      <span>
        <span className="block font-[family-name:var(--font-body)] text-xs uppercase tracking-wide opacity-80">
          {isNext ? "Next" : "Previous"}
        </span>
        <span className="mt-1 block font-[family-name:var(--font-display)] text-xl uppercase leading-none md:text-2xl">
          {merchant.name}
        </span>
      </span>
      {isNext ? (
        <span aria-hidden="true" className="text-2xl leading-none">
          →
        </span>
      ) : null}
    </Link>
  );
}
