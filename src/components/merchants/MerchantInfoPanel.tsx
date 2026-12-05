"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getMerchantHref } from "@/content/merchants";
import { useMerchantsSelection } from "@/components/merchants/MerchantsSelectionProvider";
import { marketStalls } from "@/content/market-map";

const PANEL =
  "flex h-[540px] w-[300px] shrink-0 flex-col items-center gap-5 text-center [overflow-anchor:none]";

export function MerchantInfoPanel() {
  const { selectedMerchant, selectedStallId } = useMerchantsSelection();
  const stall = marketStalls.find((item) => item.id === selectedStallId);
  const stallLabel = selectedMerchant?.location ?? selectedStallId;

  let title = "Hover a stall to see the merchant.";
  let detail = "\u00A0";
  if (selectedMerchant) {
    title = selectedMerchant.name;
    detail = stallLabel ? `Stall ${stallLabel}` : "\u00A0";
  } else if (selectedStallId && stall) {
    title = `${stall.kiosk ? "Kiosk Stall" : "Market Stall"} ${selectedStallId}`;
    detail = "Merchant coming soon!";
  }

  return (
    <div className={PANEL}>
      <div className="relative size-[300px] shrink-0 overflow-hidden border-[10px] border-[#323232] bg-secondary">
        {selectedMerchant ? (
          <Image
            src={selectedMerchant.image.src}
            alt={selectedMerchant.image.alt}
            fill
            className="object-cover"
            sizes="300px"
          />
        ) : selectedStallId && stall ? (
          <p className="flex size-full items-center justify-center font-[family-name:var(--font-display)] text-5xl uppercase text-mpm-text">
            {selectedStallId}
          </p>
        ) : (
          <Image
            src="/images/logo-square.webp"
            alt="Madison Public Market square logo with MSN PM text and a star icon in teal and orange"
            fill
            className="object-contain p-8"
            sizes="300px"
          />
        )}
      </div>

      <div className="flex h-[8.75rem] w-full flex-col items-center gap-3 overflow-hidden px-2">
        <h2 className="font-[family-name:var(--font-display)] text-[2rem] leading-[0.9] text-mpm-text uppercase">
          {title}
        </h2>
        <p className="min-h-6 text-style-body text-mpm-text">{detail}</p>
      </div>

      <div className="flex h-[52px] shrink-0 items-end justify-center">
        {selectedMerchant ? (
          <ButtonLink href={getMerchantHref(selectedMerchant.slug)}>
            Learn More
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
