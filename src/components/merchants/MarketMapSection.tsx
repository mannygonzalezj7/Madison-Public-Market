import { InteractiveMarketMap } from "@/components/merchants/InteractiveMarketMap";
import { MerchantInfoPanel } from "@/components/merchants/MerchantInfoPanel";

export function MarketMapSection() {
  return (
    <section className="px-6 pb-2 pt-8 md:px-16 md:pb-4 md:pt-10">
      <div className="mx-auto flex max-w-[1280px] items-start justify-center gap-8 [overflow-anchor:none]">
        <MerchantInfoPanel />
        <InteractiveMarketMap />
      </div>
    </section>
  );
}
