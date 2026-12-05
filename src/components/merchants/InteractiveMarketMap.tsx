"use client";

import { useRef, type PointerEvent } from "react";
import { useMerchantsSelection } from "@/components/merchants/MerchantsSelectionProvider";
import { marketMapMeta, marketStalls, type MarketStall } from "@/content/market-map";
import { getMerchantStallIds } from "@/content/merchants";

function stallAt(x: number, y: number): MarketStall | null {
  const hits = marketStalls.filter(
    (stall) =>
      x >= stall.x &&
      x <= stall.x + stall.w &&
      y >= stall.y &&
      y <= stall.y + stall.h,
  );
  if (!hits.length) return null;
  hits.sort((a, b) => a.w * a.h - b.w * b.h);
  return hits[0] ?? null;
}

const { width: MAP_W, height: MAP_H, src: MAP_SRC, alt: MAP_ALT } =
  marketMapMeta.floorPlan;

export function InteractiveMarketMap() {
  const { selectedStallId, selectStall, merchants } = useMerchantsSelection();
  const svgRef = useRef<SVGSVGElement>(null);

  function selectStallAt(event: PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const local = point.matrixTransform(matrix.inverse());
    const stall = stallAt(local.x, local.y);
    if (!stall || stall.id === selectedStallId) return;
    selectStall(stall.id);
  }

  const stallToMerchant = new Map<string, string>();
  for (const merchant of merchants) {
    for (const stallId of getMerchantStallIds(merchant)) {
      if (!stallToMerchant.has(stallId)) {
        stallToMerchant.set(stallId, merchant.slug);
      }
    }
  }

  return (
    <div className="relative w-full max-w-[787px] shrink-0 border-[10px] border-[#323232] bg-secondary shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        role="img"
        aria-label={MAP_ALT}
        className="block h-auto w-full [overflow-anchor:none]"
        onPointerMove={selectStallAt}
      >
        <title>{MAP_ALT}</title>
        <image
          href={MAP_SRC}
          x={0}
          y={0}
          width={MAP_W}
          height={MAP_H}
          preserveAspectRatio="xMidYMid meet"
        />

        {marketStalls.map((stall) => {
          const isSelected = selectedStallId === stall.id;
          const assignedSlug = stallToMerchant.get(stall.id);
          const assignedName = assignedSlug
            ? merchants.find((merchant) => merchant.slug === assignedSlug)
                ?.name
            : undefined;
          const label = assignedName
            ? `${assignedName}, stall ${stall.id}`
            : `Stall ${stall.id}${stall.kiosk ? ", kiosk" : ""}`;

          const fill = isSelected
            ? "rgba(194, 79, 46, 0.72)"
            : stall.kiosk
              ? "rgba(89, 127, 113, 0.35)"
              : assignedSlug
                ? "rgba(194, 79, 46, 0)"
                : "rgba(0, 0, 0, 0)";
          const stroke = isSelected
            ? "#c24f2e"
            : stall.kiosk
              ? "rgba(89, 127, 113, 0.9)"
              : "transparent";

          return (
            <g key={stall.id}>
              <rect
                x={stall.x}
                y={stall.y}
                width={stall.w}
                height={stall.h}
                rx={stall.kiosk ? 2 : 1}
                fill={fill}
                stroke={stroke}
                strokeWidth={isSelected ? 2 : stall.kiosk ? 1 : 0}
                pointerEvents="fill"
                className="cursor-pointer focus:outline-none focus-visible:stroke-primary focus-visible:stroke-[3]"
                role="button"
                tabIndex={0}
                aria-label={label}
                aria-pressed={isSelected}
                onFocus={() => selectStall(stall.id)}
                onClick={() => selectStall(stall.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectStall(stall.id);
                  }
                }}
              >
                <title>{label}</title>
              </rect>

              {isSelected ? (
                <text
                  x={stall.x + stall.w / 2}
                  y={stall.y + stall.h / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="pointer-events-none select-none"
                  fill="#ffffff"
                  fontSize={Math.min(14, Math.max(8, stall.w * 0.28))}
                  fontFamily="var(--font-display), sans-serif"
                  fontWeight={700}
                >
                  {stall.id === "Artworking" ? "AW" : stall.id}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
