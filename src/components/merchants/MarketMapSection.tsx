import { InteractiveMarketMap } from "@/components/merchants/InteractiveMarketMap";
import { MerchantInfoPanel } from "@/components/merchants/MerchantInfoPanel";

export function MarketMapSection() {
  return (
    <section className="px-6 py-8 md:px-16 md:py-10">
      <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-8 lg:gap-10">
        <MerchantInfoPanel />
        <InteractiveMarketMap />
      </div>
    </section>
  );
}
