"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2 } from "lucide-react";
import type { Car } from "@/types";
import {
  formatDateAr,
  formatEgp,
  formatGearbox,
  formatKm,
  formatSellerType,
} from "@/lib/format";
import { COMMON, PLACEHOLDER } from "@/lib/strings";

interface CarCardProps {
  car: Car;
  saved: boolean;
  onToggleSave: (carId: string) => void;
  featured?: boolean;
}

export function CarCard({ car, saved, onToggleSave, featured = false }: CarCardProps) {
  const isSold = car.status === "sold";
  const isPending = car.status === "under_inspection";
  const isInspected = car.inspection.status === "passed";
  const primaryPhoto = car.photos[0];

  return (
    <article
      className={`overflow-hidden rounded-card border border-b3-line bg-b3-paper ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <Link href={`/cars/${car.id}`} className="block focus:outline-none">
        <div
          className="relative w-full overflow-hidden border-b border-b3-line"
          style={{
            aspectRatio: "4 / 3",
            backgroundColor: "var(--b3-photo-surface)",
          }}
        >
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-meta text-b3-muted">
            {primaryPhoto?.label || PLACEHOLDER.photoPlaceholder}
          </div>

          <span className="absolute top-3 inset-inline-start-3 rounded-chip border border-b3-line bg-b3-paper px-2 py-0.5 text-caption text-b3-muted">
            {PLACEHOLDER.demoLabel}
          </span>

          {isSold && (
            <span className="absolute top-3 inset-inline-end-3 rounded-chip bg-b3-ink px-2 py-0.5 text-caption font-semibold text-b3-paper">
              {COMMON.sold}
            </span>
          )}
          {!isSold && isPending && (
            <span className="absolute top-3 inset-inline-end-3 rounded-chip border border-b3-line bg-b3-paper px-2 py-0.5 text-caption font-semibold text-b3-ink">
              {COMMON.pendingInspection}
            </span>
          )}
        </div>
      </Link>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link href={`/cars/${car.id}`} className="block focus:outline-none">
              <div className="flex flex-wrap items-baseline gap-2">
                {isSold && car.finalSoldPriceEgp ? (
                  <>
                    <span className="b3-ltr font-display text-card-title font-extrabold text-b3-ink line-through">
                      {formatEgp(car.priceEgp)}
                    </span>
                    <span className="font-display text-card-title font-extrabold text-b3-red">
                      <span className="b3-ltr">{formatEgp(car.finalSoldPriceEgp)}</span>{" "}
                      {COMMON.currency}
                    </span>
                  </>
                ) : (
                  <span className="font-display text-card-title font-extrabold text-b3-ink">
                    <span className="b3-ltr">{formatEgp(car.priceEgp)}</span>{" "}
                    {COMMON.currency}
                  </span>
                )}
              </div>

              <h3 className="mt-1 text-body font-semibold text-b3-ink leading-snug">
                {car.titleAr}
              </h3>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(car.id)}
            aria-pressed={saved}
            aria-label={saved ? COMMON.saved : COMMON.save}
            className="b3-tap inline-flex shrink-0 flex-col items-center justify-center rounded-control text-caption text-b3-muted hover:text-b3-ink"
          >
            <Bookmark
              size={20}
              strokeWidth={1.5}
              className={saved ? "text-b3-red fill-b3-red" : "text-b3-muted"}
              aria-hidden="true"
            />
            <span className="mt-0.5 text-caption leading-none">
              {saved ? COMMON.saved : COMMON.save}
            </span>
          </button>
        </div>

        <p className="mt-2 text-meta text-b3-muted">
          <span className="b3-ltr">{car.year}</span>
          {" · "}
          <span className="b3-ltr">{formatKm(car.km)}</span> {COMMON.km}
          {" · "}
          {formatGearbox(car.gearbox)}
          {" · "}
          {car.area}
          {" · "}
          <span className="b3-hairline-label text-b3-ink">
            {formatSellerType(car.seller.type, true)}
          </span>
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption">
          {isSold && car.soldAt ? (
            <span className="text-b3-muted">
              {COMMON.sold} · اتقفلت في {formatDateAr(car.soldAt)}
            </span>
          ) : isInspected ? (
            <span className="inline-flex items-center gap-1 font-semibold text-b3-ok">
              <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
              {car.inspection.summary}
            </span>
          ) : isPending ? (
            <span className="text-b3-ink">{car.inspection.summary}</span>
          ) : (
            <span className="text-b3-muted">{COMMON.noInspectionShort}</span>
          )}

          {car.marketComparison && !isSold && (
            <span className="text-b3-red font-semibold">
              {car.marketComparison.claimLabel} (مقارنة جوه الإعلان)
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
