"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getMerchantStallIds,
  merchantCategories,
  type Merchant,
  type MerchantCategory,
} from "@/content/merchants";
import { marketStalls } from "@/content/market-map";
import { sanitizeSearchQuery } from "@/lib/sanitize-input";

type MerchantsSelectionContextValue = {
  merchants: Merchant[];
  categories: typeof merchantCategories;
  selectedStallId: string | null;
  selectedMerchant: Merchant | null;
  activeCategory: MerchantCategory | "all";
  searchQuery: string;
  filteredMerchants: Merchant[];
  selectStall: (stallId: string) => void;
  selectMerchant: (slug: string) => void;
  setActiveCategory: (category: MerchantCategory | "all") => void;
  setSearchQuery: (query: string) => void;
};

const MerchantsSelectionContext =
  createContext<MerchantsSelectionContextValue | null>(null);

export function useMerchantsSelection() {
  const context = useContext(MerchantsSelectionContext);
  if (!context) {
    throw new Error(
      "useMerchantsSelection must be used within MerchantsSelectionProvider",
    );
  }
  return context;
}

export function MerchantsSelectionProvider({
  children,
  merchants,
}: {
  children: ReactNode;
  merchants: Merchant[];
}) {
  const findMerchantByStall = useCallback(
    (stallId: string) =>
      merchants.find((merchant) =>
        getMerchantStallIds(merchant).includes(stallId),
      ) ?? null,
    [merchants],
  );

  const findMerchantBySlug = useCallback(
    (slug: string) =>
      merchants.find((merchant) => merchant.slug === slug) ?? null,
    [merchants],
  );

  const [selectedStallId, setSelectedStallId] = useState<string | null>(null);
  const [selectedMerchantSlug, setSelectedMerchantSlug] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    MerchantCategory | "all"
  >("all");
  const [searchQuery, setSearchQueryState] = useState("");
  const setSearchQuery = useCallback(
    (query: string) => setSearchQueryState(sanitizeSearchQuery(query)),
    [],
  );

  const selectedMerchant = useMemo(() => {
    if (!selectedMerchantSlug) return null;
    return findMerchantBySlug(selectedMerchantSlug) ?? null;
  }, [findMerchantBySlug, selectedMerchantSlug]);

  const filteredMerchants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return merchants.filter((merchant) => {
      const matchesCategory =
        activeCategory === "all" ||
        merchant.categories.includes(activeCategory);
      const matchesQuery =
        !query ||
        merchant.name.toLowerCase().includes(query) ||
        merchant.slug.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, merchants, searchQuery]);

  const selectStall = useCallback(
    (stallId: string) => {
      setSelectedStallId(stallId);
      const assigned = findMerchantByStall(stallId);
      setSelectedMerchantSlug(assigned?.slug ?? "");
    },
    [findMerchantByStall],
  );

  const selectMerchant = useCallback(
    (slug: string) => {
      setSelectedMerchantSlug(slug);
      const merchant = findMerchantBySlug(slug);
      const stallIds = merchant ? getMerchantStallIds(merchant) : [];
      setSelectedStallId(stallIds[0] ?? null);
    },
    [findMerchantBySlug],
  );

  const value = useMemo(
    () => ({
      merchants,
      categories: merchantCategories,
      selectedStallId,
      selectedMerchant,
      activeCategory,
      searchQuery,
      filteredMerchants,
      selectStall,
      selectMerchant,
      setActiveCategory,
      setSearchQuery,
    }),
    [
      activeCategory,
      filteredMerchants,
      merchants,
      searchQuery,
      selectMerchant,
      selectStall,
      selectedMerchant,
      selectedStallId,
    ],
  );

  return (
    <MerchantsSelectionContext.Provider value={value}>
      {children}
    </MerchantsSelectionContext.Provider>
  );
}

export function getStallLabel(stallId: string) {
  return marketStalls.find((stall) => stall.id === stallId)?.id ?? stallId;
}
