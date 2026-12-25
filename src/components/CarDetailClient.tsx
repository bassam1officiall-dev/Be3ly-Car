"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import type { Car } from "@/types";
import {
  buildWhatsappUrl,
  formatDateAr,
  formatEgp,
  formatFuel,
  formatGearbox,
  formatKm,
  formatSellerType,
} from "@/lib/format";
import { COMMON, LISTING_PAGE, PLACEHOLDER } from "@/lib/strings";
import { useShortlist } from "@/lib/shortlist";
import { BottomSheet } from "./BottomSheet";

interface CarDetailClientProps {
  car: Car;
}

export function CarDetailClient({ car }: CarDetailClientProps) {
  const { isSaved, toggleSave } = useShortlist();
  const saved = isSaved(car.id);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [contactRevealed, setContactRevealed] = useState(false);
  const [activeSheet, setActiveSheet] = useState<
    null | "inspection" | "finance" | "report"
  >(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const photos = car.photos.length > 0 ? car.photos : [{ id: "empty", url: null, alt: car.titleAr, label: PLACEHOLDER.photoMissing }];
  const currentPhoto = photos[photoIndex];
  const isSold = car.status === "sold";
  const isInspected = car.inspection.status === "passed";
  const isPending = car.inspection.status === "pending";

  const whatsappUrl = buildWhatsappUrl(
    car.seller.whatsapp,
    `السلام عليكم، بسأل عن عربية ${car.titleAr} (${formatEgp(car.priceEgp)} جنيه) على بيعلي كار.`
  );

  const licenseLabel =
    car.licenseStatus === "valid"
      ? COMMON.licenseValid
      : car.licenseStatus === "expiring"
        ? COMMON.licenseExpiring
        : COMMON.licenseExpired;

  const handleSheetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSheet(null);
    setSubmittedNotice(LISTING_PAGE.submittedHint);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-4 md:px-6 md:py-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <Link
          href="/cars"
          className="b3-tap inline-flex items-center gap-1.5 text-meta text-b3-ink hover:text-b3-red"
        >
          <ArrowRight size={20} strokeWidth={1.5} className="ltr:rotate-180" aria-hidden="true" />
          <span>{COMMON.backToCars}</span>
        </Link>
        <span className="rounded-chip border border-b3-line bg-b3-paper px-2 py-0.5 text-caption text-b3-muted">
          {PLACEHOLDER.demoLabel}
        </span>
      </div>

      {/* Main listing card */}
      <div className="overflow-hidden rounded-card border border-b3-line bg-b3-paper">
        {/* Gallery with counter */}
        <div
          className="relative w-full border-b border-b3-line"
          style={{
            aspectRatio: "4 / 3",
            backgroundColor: "var(--b3-photo-surface)",
          }}
        >
          <div className="flex h-full w-full items-center justify-center px-6 text-center text-body text-b3-muted">
            {currentPhoto.label}
          </div>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setPhotoIndex((i) => (i === 0 ? photos.length - 1 : i - 1))}
                aria-label="الصورة السابقة"
                className="b3-tap absolute top-1/2 -translate-y-1/2 inset-inline-start-3 inline-flex items-center justify-center rounded-control border border-b3-line bg-b3-paper text-b3-ink"
              >
                <ChevronRight size={20} strokeWidth={1.5} className="ltr:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setPhotoIndex((i) => (i + 1) % photos.length)}
                aria-label="الصورة التالية"
                className="b3-tap absolute top-1/2 -translate-y-1/2 inset-inline-end-3 inline-flex items-center justify-center rounded-control border border-b3-line bg-b3-paper text-b3-ink"
              >
                <ChevronLeft size={20} strokeWidth={1.5} className="ltr:rotate-180" />
              </button>
            </>
          )}

          <span className="absolute bottom-3 inset-inline-start-3 rounded-chip bg-b3-ink/85 px-2.5 py-1 text-caption text-b3-paper">
            {LISTING_PAGE.photoCounter(photoIndex + 1, photos.length)}
          </span>
        </div>

        <div className="p-4 md:p-6">
          {/* Seller eyebrow + save */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-caption font-semibold text-b3-red">
                {formatSellerType(car.seller.type)}
              </p>

              {isSold && car.finalSoldPriceEgp ? (
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="b3-ltr font-display text-section font-extrabold text-b3-muted line-through">
                    {formatEgp(car.priceEgp)}
                  </span>
                  <span className="font-display text-section font-extrabold text-b3-red">
                    <span className="b3-ltr">{formatEgp(car.finalSoldPriceEgp)}</span>{" "}
                    {COMMON.currency}
                  </span>
                </div>
              ) : (
                <p className="mt-1 font-display text-hero font-extrabold text-b3-ink">
                  <span className="b3-ltr">{formatEgp(car.priceEgp)}</span> {COMMON.currency}
                </p>
              )}

              <h1 className="mt-1 text-card-title font-semibold text-b3-ink">
                {car.titleAr}
              </h1>
              <p className="mt-0.5 text-caption text-b3-muted">
                <span className="b3-ltr">{car.makeLatin} {car.modelLatin}{car.trim ? ` ${car.trim}` : ""}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleSave(car.id)}
              aria-pressed={saved}
              className="b3-tap inline-flex shrink-0 flex-col items-center justify-center rounded-control border border-b3-line px-3 text-caption text-b3-ink"
            >
              <Bookmark
                size={20}
                strokeWidth={1.5}
                className={saved ? "text-b3-red fill-b3-red" : "text-b3-muted"}
                aria-hidden="true"
              />
              <span className="mt-0.5">{saved ? COMMON.saved : COMMON.save}</span>
            </button>
          </div>

          {/* Sold banner */}
          {isSold && (
            <div className="mt-4 rounded-control border border-b3-ink bg-b3-ground p-3">
              <p className="text-body font-semibold text-b3-ink">
                {LISTING_PAGE.soldBannerTitle}
                {car.soldAt ? ` · ${formatDateAr(car.soldAt)}` : ""}
              </p>
              <p className="mt-0.5 text-meta text-b3-muted">
                {LISTING_PAGE.soldBannerNote}
              </p>
            </div>
          )}

          {/* Market comparison block — shown ONLY when comparison data exists */}
          {car.marketComparison && !isSold && (
            <div className="mt-4 rounded-control border border-b3-line bg-b3-ground p-3">
              <p className="text-meta font-semibold text-b3-red">
                {LISTING_PAGE.marketTitle}: {car.marketComparison.claimLabel}
              </p>
              <p className="mt-1 text-meta text-b3-ink">
                سعر السوق المتداول:{" "}
                <span className="b3-ltr font-semibold">
                  {formatEgp(car.marketComparison.marketRangeMinEgp)} -{" "}
                  {formatEgp(car.marketComparison.marketRangeMaxEgp)}
                </span>{" "}
                {COMMON.currency}
              </p>
              <p className="mt-0.5 text-caption text-b3-muted">
                {car.marketComparison.sourceNote}
              </p>
            </div>
          )}

          {/* 6-cell specs grid */}
          <div className="mt-5 grid grid-cols-3 border-y border-b3-line">
            <div className="border-b border-inline-end border-b3-line p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.year}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink b3-ltr text-start">
                {car.year}
              </p>
            </div>
            <div className="border-b border-inline-end border-b3-line p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.km}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink">
                <span className="b3-ltr">{formatKm(car.km)}</span> {COMMON.km}
              </p>
            </div>
            <div className="border-b border-b3-line p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.gearbox}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink">
                {formatGearbox(car.gearbox)}
              </p>
            </div>
            <div className="border-inline-end border-b3-line p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.fuel}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink">
                {formatFuel(car.fuel)}
              </p>
            </div>
            <div className="border-inline-end border-b3-line p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.location}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink">{car.area}</p>
            </div>
            <div className="p-3">
              <p className="text-caption text-b3-muted">{LISTING_PAGE.specs.license}</p>
              <p className="mt-0.5 text-body font-semibold text-b3-ink">{licenseLabel}</p>
            </div>
          </div>

          {car.vin && (
            <p className="mt-3 text-caption text-b3-muted">
              {LISTING_PAGE.vinLabel}: <span className="b3-ltr text-b3-ink">{car.vin}</span>
            </p>
          )}

          {/* Condition / inspection block */}
          <div className="mt-5 rounded-control border border-b3-line bg-b3-ground p-4">
            <h2 className="text-body font-semibold text-b3-ink">
              {LISTING_PAGE.conditionTitle}
            </h2>
            {isInspected ? (
              <div className="mt-2">
                <p className="inline-flex items-center gap-1.5 text-meta font-semibold text-b3-ok">
                  <CheckCircle2 size={20} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    الفحص: {car.inspection.pointsChecked} نقطة،{" "}
                    {car.inspection.accidentsRecorded ? "في ملاحظات مسجّلة" : "مفيش حوادث مسجّلة"}
                    {car.inspection.hasPhotoReport ? "، تقرير مصوّر" : ""}.
                  </span>
                </p>
                {car.inspection.notes && car.inspection.notes.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-meta text-b3-ink">
                    {car.inspection.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                )}
              </div>
            ) : isPending ? (
              <p className="mt-1 text-meta text-b3-ink">
                {COMMON.pendingInspectionDetail}
              </p>
            ) : (
              <p className="mt-1 text-meta text-b3-muted">
                {COMMON.noInspectionDetail}
              </p>
            )}
          </div>

          {/* Description */}
          <p className="mt-4 text-body text-b3-ink">{car.descriptionAr}</p>

          {/* Installment note if eligible */}
          {car.installmentEligible && !isSold && (
            <div className="mt-4 rounded-control border border-b3-line p-3 text-meta text-b3-ink">
              {LISTING_PAGE.installmentNote(
                car.installmentDownPercent ?? 20,
                car.installmentMinYears ?? 1,
                car.installmentMaxYears ?? 5
              )}
            </div>
          )}

          {/* Seller block */}
          <div className="mt-5 border-t border-b3-line pt-4">
            <h2 className="text-caption text-b3-muted">{LISTING_PAGE.sellerTitle}</h2>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-body font-semibold text-b3-ink">
                  {car.seller.showroomSlug ? (
                    <Link
                      href={`/showrooms/${car.seller.showroomSlug}`}
                      className="underline underline-offset-4 hover:text-b3-red"
                    >
                      {car.seller.name}
                    </Link>
                  ) : (
                    car.seller.name
                  )}
                </p>
                <p className="text-meta text-b3-muted">
                  {car.seller.city}
                  {car.seller.responseTimeText ? ` · ${car.seller.responseTimeText}` : ""}
                </p>
              </div>
              {car.seller.verified && (
                <span className="inline-flex items-center gap-1 text-caption font-semibold text-b3-ok">
                  <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>موثّق</span>
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          {!isSold && (
            <div className="mt-5 space-y-2.5">
              {!contactRevealed ? (
                <button
                  type="button"
                  onClick={() => setContactRevealed(true)}
                  className="b3-tap flex w-full items-center justify-center gap-2 rounded-control bg-b3-ink px-4 py-3 text-body font-semibold text-b3-paper hover:opacity-95"
                >
                  <MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />
                  <span>{LISTING_PAGE.whatsappCta}</span>
                </button>
              ) : (
                <div className="rounded-control border border-b3-ink p-3">
                  <p className="text-caption text-b3-muted">
                    {LISTING_PAGE.whatsappUnlockedHint}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="b3-ltr font-display text-card-title font-extrabold text-b3-ink">
                      {car.seller.phone}
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="b3-tap inline-flex items-center justify-center gap-2 rounded-control bg-b3-ink px-4 text-meta font-semibold text-b3-paper"
                    >
                      <MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />
                      <span>افتح واتساب</span>
                    </a>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSubmittedNotice(null);
                  setActiveSheet("inspection");
                }}
                className="b3-tap flex w-full items-center justify-center rounded-control border border-b3-ink bg-b3-paper px-4 py-3 text-body font-semibold text-b3-ink hover:bg-b3-ground"
              >
                {LISTING_PAGE.bookInspectionCta}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {car.installmentEligible && (
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedNotice(null);
                      setActiveSheet("finance");
                    }}
                    className="b3-tap text-meta font-semibold text-b3-ink underline underline-offset-4 hover:text-b3-red"
                  >
                    {LISTING_PAGE.requestFinanceCta}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedNotice(null);
                    setActiveSheet("report");
                  }}
                  className="b3-tap inline-flex items-center gap-1.5 text-meta text-b3-muted hover:text-b3-red"
                >
                  <Flag size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{LISTING_PAGE.reportListingCta}</span>
                </button>
              </div>
            </div>
          )}

          {submittedNotice && (
            <p className="mt-3 rounded-chip border border-b3-ok bg-b3-paper px-3 py-2 text-meta text-b3-ok">
              {submittedNotice}
            </p>
          )}

          {/* Safety note */}
          <p className="mt-5 flex items-start gap-2 border-t border-b3-line pt-4 text-caption text-b3-muted">
            <ShieldAlert size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{LISTING_PAGE.safetyNote}</span>
          </p>
        </div>
      </div>

      {/* Bottom Sheets */}
      <BottomSheet
        open={activeSheet === "inspection"}
        onClose={() => setActiveSheet(null)}
        title={LISTING_PAGE.inspectionModalTitle}
      >
        <form onSubmit={handleSheetSubmit} className="space-y-3">
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.nameLabel}</label>
            <input
              required
              type="text"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.phoneLabel}</label>
            <input
              required
              type="tel"
              dir="ltr"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.dateLabel}</label>
            <input
              required
              type="date"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <button
            type="submit"
            className="b3-tap w-full rounded-control bg-b3-ink text-body font-semibold text-b3-paper"
          >
            {COMMON.submit}
          </button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={activeSheet === "finance"}
        onClose={() => setActiveSheet(null)}
        title={LISTING_PAGE.financeModalTitle}
      >
        <form onSubmit={handleSheetSubmit} className="space-y-3">
          <p className="text-meta text-b3-muted">
            مقدم {car.installmentDownPercent ?? 20}% · من {car.installmentMinYears ?? 1} لـ{" "}
            {car.installmentMaxYears ?? 5} سنين. القسط الفعلي بيتحدد بعد مراجعة البيانات.
          </p>
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.nameLabel}</label>
            <input
              required
              type="text"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.phoneLabel}</label>
            <input
              required
              type="tel"
              dir="ltr"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <button
            type="submit"
            className="b3-tap w-full rounded-control bg-b3-ink text-body font-semibold text-b3-paper"
          >
            {COMMON.send}
          </button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={activeSheet === "report"}
        onClose={() => setActiveSheet(null)}
        title={LISTING_PAGE.reportModalTitle}
      >
        <form onSubmit={handleSheetSubmit} className="space-y-3">
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.reasonLabel}</label>
            <select
              required
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            >
              {LISTING_PAGE.reportReasons.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{LISTING_PAGE.notesLabel}</label>
            <textarea
              rows={3}
              className="mt-1 w-full rounded-control border border-b3-line bg-b3-ground p-3 text-body"
            />
          </div>
          <button
            type="submit"
            className="b3-tap w-full rounded-control bg-b3-ink text-body font-semibold text-b3-paper"
          >
            {COMMON.send}
          </button>
        </form>
      </BottomSheet>
    </div>
  );
}
