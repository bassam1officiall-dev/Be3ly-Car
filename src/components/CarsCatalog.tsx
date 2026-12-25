"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Car, CarCondition, Gearbox } from "@/types";
import { CarCard } from "./CarCard";
import { useShortlist } from "@/lib/shortlist";
import { CARS_PAGE, COMMON } from "@/lib/strings";

type SortKey = "newest" | "price_asc" | "price_desc" | "km_asc";

interface CarsCatalogProps {
  initialCars: Car[];
}

export function CarsCatalog({ initialCars }: CarsCatalogProps) {
  const { savedIds, isSaved, toggleSave } = useShortlist();
  const [query, setQuery] = useState("");
  const [condition, setCondition] = useState<CarCondition | "all">("all");
  const [gearbox, setGearbox] = useState<Gearbox | "all">("all");
  const [inspectedOnly, setInspectedOnly] = useState(false);
  const [installmentOnly, setInstallmentOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("newest");

  const counts = useMemo(() => {
    return {
      all: initialCars.length,
      used: initialCars.filter((c) => c.condition === "used").length,
      new: initialCars.filter((c) => c.condition === "new").length,
      automatic: initialCars.filter((c) => c.gearbox === "automatic").length,
      inspected: initialCars.filter((c) => c.inspection.status === "passed").length,
      installment: initialCars.filter((c) => c.installmentEligible).length,
      saved: initialCars.filter((c) => savedIds.includes(c.id)).length,
    };
  }, [initialCars, savedIds]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const seen = new Set<string>();
    const results: string[] = [];
    for (const car of initialCars) {
      const candidate = `${car.make} ${car.model}`;
      const hay = `${car.titleAr} ${car.makeLatin} ${car.modelLatin} ${car.area}`.toLowerCase();
      if (hay.includes(q) && !seen.has(candidate)) {
        seen.add(candidate);
        results.push(candidate);
      }
      if (results.length >= 4) break;
    }
    return results;
  }, [initialCars, query]);

  const hasActiveFilter =
    query.trim().length > 0 ||
    condition !== "all" ||
    gearbox !== "all" ||
    inspectedOnly ||
    installmentOnly ||
    savedOnly;

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialCars.filter((car) => {
      if (q) {
        const hay = `${car.titleAr} ${car.make} ${car.model} ${car.makeLatin} ${car.modelLatin} ${car.area} ${car.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (condition !== "all" && car.condition !== condition) return false;
      if (gearbox !== "all" && car.gearbox !== gearbox) return false;
      if (inspectedOnly && car.inspection.status !== "passed") return false;
      if (installmentOnly && !car.installmentEligible) return false;
      if (savedOnly && !savedIds.includes(car.id)) return false;
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sort === "price_asc") return a.priceEgp - b.priceEgp;
      if (sort === "price_desc") return b.priceEgp - a.priceEgp;
      if (sort === "km_asc") return a.km - b.km;
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    });
    return sorted;
  }, [initialCars, query, condition, gearbox, inspectedOnly, installmentOnly, savedOnly, savedIds, sort]);

  const clearAll = () => {
    setQuery("");
    setCondition("all");
    setGearbox("all");
    setInspectedOnly(false);
    setInstallmentOnly(false);
    setSavedOnly(false);
  };

  return (
    <div>
      {/* Search field (one field, text suggestions, no modal) */}
      <div className="border-b border-b3-line bg-b3-paper">
        <div className="mx-auto max-w-6xl px-4 py-4 md:px-6">
          <h1 className="font-display text-section font-extrabold text-b3-ink">
            {CARS_PAGE.title}
          </h1>
          <div className="relative mt-3 max-w-xl">
            <label htmlFor="b3-car-search" className="sr-only">
              {CARS_PAGE.searchPlaceholder}
            </label>
            <Search
              size={20}
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-inline-start-3 text-b3-muted"
              aria-hidden="true"
            />
            <input
              id="b3-car-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={CARS_PAGE.searchPlaceholder}
              className="b3-tap w-full rounded-control border border-b3-line bg-b3-ground py-2.5 ps-10 pe-10 text-body text-b3-ink placeholder:text-b3-muted focus:border-b3-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={COMMON.clear}
                className="b3-tap absolute top-1/2 -translate-y-1/2 inset-inline-end-1 inline-flex items-center justify-center text-b3-muted hover:text-b3-ink"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-meta">
              <span className="text-b3-muted">{CARS_PAGE.suggestionsTitle}:</span>
              {suggestions.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => setQuery(text)}
                  className="text-b3-ink underline underline-offset-4 hover:text-b3-red"
                >
                  {text}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sticky horizontal filter bar */}
      <div className="sticky top-14 z-30 border-b border-b3-line bg-b3-paper">
        <div className="mx-auto max-w-6xl px-4 py-2.5 md:px-6">
          <div className="b3-no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={clearAll}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                !hasActiveFilter
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.all} <span className="b3-ltr">{counts.all}</span>
            </button>

            <button
              type="button"
              onClick={() => setCondition(condition === "used" ? "all" : "used")}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                condition === "used"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.used} <span className="b3-ltr">{counts.used}</span>
            </button>

            <button
              type="button"
              onClick={() => setCondition(condition === "new" ? "all" : "new")}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                condition === "new"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.newCar} <span className="b3-ltr">{counts.new}</span>
            </button>

            <button
              type="button"
              onClick={() => setGearbox(gearbox === "automatic" ? "all" : "automatic")}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                gearbox === "automatic"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.automatic} <span className="b3-ltr">{counts.automatic}</span>
            </button>

            <button
              type="button"
              onClick={() => setInspectedOnly((v) => !v)}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                inspectedOnly
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.inspectedOnly} <span className="b3-ltr">{counts.inspected}</span>
            </button>

            <button
              type="button"
              onClick={() => setInstallmentOnly((v) => !v)}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                installmentOnly
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {COMMON.installment} <span className="b3-ltr">{counts.installment}</span>
            </button>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`b3-tap shrink-0 rounded-chip border px-3 text-meta whitespace-nowrap ${
                savedOnly
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {CARS_PAGE.savedOnly} <span className="b3-ltr">{counts.saved}</span>
            </button>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAll}
                className="b3-tap shrink-0 rounded-chip border border-dashed border-b3-muted bg-b3-paper px-3 text-meta text-b3-ink whitespace-nowrap"
              >
                {COMMON.clear}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results meta & grid */}
      <div className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
        <p className="mb-3 rounded-chip border border-b3-line bg-b3-paper px-3 py-2 text-caption text-b3-muted">
          {CARS_PAGE.demoBanner}
        </p>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-body font-semibold text-b3-ink">
            <span className="b3-ltr">{filteredCars.length}</span> {CARS_PAGE.carCountSuffix}
          </p>

          <label className="inline-flex items-center gap-2 text-meta text-b3-muted">
            <span>{COMMON.sortLabel}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="b3-tap rounded-control border border-b3-line bg-b3-paper px-2.5 text-meta text-b3-ink focus:border-b3-ink focus:outline-none"
            >
              <option value="newest">{COMMON.sortNewest}</option>
              <option value="price_asc">{COMMON.sortPriceAsc}</option>
              <option value="price_desc">{COMMON.sortPriceDesc}</option>
              <option value="km_asc">{COMMON.sortKmAsc}</option>
            </select>
          </label>
        </div>

        {filteredCars.length === 0 ? (
          <div className="rounded-card border border-b3-line bg-b3-paper p-8 text-center">
            <h2 className="font-display text-card-title font-extrabold text-b3-ink">
              {CARS_PAGE.emptyTitle}
            </h2>
            <p className="mt-2 text-meta text-b3-muted">{CARS_PAGE.emptyHint}</p>
            <button
              type="button"
              onClick={clearAll}
              className="b3-tap mt-4 inline-flex items-center justify-center rounded-control border border-b3-ink px-5 text-meta font-semibold text-b3-ink"
            >
              {CARS_PAGE.clearAll}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                saved={isSaved(car.id)}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
