"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";
import { DEMO_CARS } from "@/data/cars";
import { DEMO_LEADS, DEMO_OFFERS } from "@/data/dashboard";
import { DEMO_DEALER } from "@/data/showrooms";
import { formatEgp, formatListingStatus } from "@/lib/format";
import { COMMON, DASHBOARDS, PLACEHOLDER } from "@/lib/strings";

interface DraftCarRow {
  make: string;
  model: string;
  year: string;
  km: string;
  price: string;
  city: string;
}

export default function DealerDashboardPage() {
  const [stockTab, setStockTab] = useState<"published" | "reserved" | "sold">("published");
  const [csvCount, setCsvCount] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<DraftCarRow[]>([
    { make: "تويوتا", model: "كورولا", year: "2021", km: "65000", price: "1100000", city: "القاهرة" },
  ]);

  const stockCars = DEMO_CARS.filter((c) => {
    if (stockTab === "sold") return c.status === "sold";
    if (stockTab === "reserved") return c.status === "reserved";
    return c.status === "published" || c.status === "has_offer";
  });

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    setCsvCount(Math.max(0, lines.length - 1));
  };

  const addDraftRow = () => {
    setDrafts((prev) => [
      ...prev,
      { make: "", model: "", year: "", km: "", price: "", city: "" },
    ]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-hero font-extrabold text-b3-ink">
            {DASHBOARDS.dealer.title}
          </h1>
          <p className="mt-1 text-body text-b3-muted">
            {DEMO_DEALER.name} · {DEMO_DEALER.city}
          </p>
        </div>
        <span className="rounded-chip border border-b3-line bg-b3-paper px-2.5 py-1 text-caption text-b3-muted">
          {PLACEHOLDER.demoLabel}
        </span>
      </div>

      {/* Stock View */}
      <section className="mt-6 rounded-card border border-b3-line bg-b3-paper p-4 md:p-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStockTab("published")}
            className={`b3-tap rounded-chip border px-3 text-meta ${
              stockTab === "published"
                ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                : "border-b3-line bg-b3-paper text-b3-ink"
            }`}
          >
            {DASHBOARDS.dealer.stockTabPublished}
          </button>
          <button
            type="button"
            onClick={() => setStockTab("reserved")}
            className={`b3-tap rounded-chip border px-3 text-meta ${
              stockTab === "reserved"
                ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                : "border-b3-line bg-b3-paper text-b3-ink"
            }`}
          >
            {DASHBOARDS.dealer.stockTabReserved}
          </button>
          <button
            type="button"
            onClick={() => setStockTab("sold")}
            className={`b3-tap rounded-chip border px-3 text-meta ${
              stockTab === "sold"
                ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                : "border-b3-line bg-b3-paper text-b3-ink"
            }`}
          >
            {DASHBOARDS.dealer.stockTabSold}
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-start text-meta">
            <thead>
              <tr className="border-b border-b3-line text-b3-muted">
                <th className="py-2 text-start font-normal">العربية</th>
                <th className="py-2 text-start font-normal">السعر</th>
                <th className="py-2 text-start font-normal">المكان</th>
                <th className="py-2 text-start font-normal">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-b3-line">
              {stockCars.map((car) => (
                <tr key={car.id}>
                  <td className="py-3 font-semibold text-b3-ink">{car.titleAr}</td>
                  <td className="py-3">
                    <span className="b3-ltr">{formatEgp(car.priceEgp)}</span> {COMMON.currency}
                  </td>
                  <td className="py-3 text-b3-muted">{car.area}</td>
                  <td className="py-3">{formatListingStatus(car.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bulk listing (CSV + repeated form) */}
      <section className="mt-6 rounded-card border border-b3-line bg-b3-paper p-4 md:p-5">
        <h2 className="font-display text-card-title font-extrabold text-b3-ink">
          {DASHBOARDS.dealer.bulkTitle}
        </h2>
        <p className="mt-1 text-meta text-b3-muted">{DASHBOARDS.dealer.bulkHint}</p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="b3-tap inline-flex cursor-pointer items-center gap-2 rounded-control border border-dashed border-b3-muted bg-b3-ground px-4 text-meta text-b3-ink">
            <Upload size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>اختار ملف CSV</span>
            <input type="file" accept=".csv,text/csv" className="sr-only" onChange={handleCsvFile} />
          </label>
          {csvCount !== null && (
            <span className="text-meta text-b3-ok">
              اتقرى <span className="b3-ltr">{csvCount}</span> صف جاهز للمراجعة.
            </span>
          )}
        </div>

        <div className="mt-4 space-y-2">
          {drafts.map((row, idx) => (
            <div key={idx} className="grid grid-cols-2 gap-2 md:grid-cols-6">
              <input
                value={row.make}
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, make: val } : r)));
                }}
                placeholder="الماركة"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
              <input
                value={row.model}
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, model: val } : r)));
                }}
                placeholder="الموديل"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
              <input
                value={row.year}
                dir="ltr"
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, year: val } : r)));
                }}
                placeholder="السنة"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
              <input
                value={row.km}
                dir="ltr"
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, km: val } : r)));
                }}
                placeholder="العداد"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
              <input
                value={row.price}
                dir="ltr"
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, price: val } : r)));
                }}
                placeholder="السعر"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
              <input
                value={row.city}
                onChange={(e) => {
                  const val = e.target.value;
                  setDrafts((p) => p.map((r, i) => (i === idx ? { ...r, city: val } : r)));
                }}
                placeholder="المنطقة"
                className="b3-tap rounded-control border border-b3-line bg-b3-ground px-2.5 text-meta"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addDraftRow}
          className="b3-tap mt-3 rounded-control border border-b3-ink px-4 text-meta font-semibold text-b3-ink"
        >
          {DASHBOARDS.dealer.addRowBtn}
        </button>
      </section>

      {/* Leads + Offers */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-card border border-b3-line bg-b3-paper p-4">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {DASHBOARDS.dealer.leadsTitle}
          </h2>
          <ul className="mt-3 divide-y divide-b3-line text-meta">
            {DEMO_LEADS.map((lead) => (
              <li key={lead.id} className="py-3">
                <p className="font-semibold text-b3-ink">{lead.buyerName} · {lead.carTitle}</p>
                <p className="text-b3-muted">{lead.message}</p>
                <p className="b3-ltr mt-0.5 text-caption text-b3-ink text-start">{lead.buyerPhone}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-card border border-b3-line bg-b3-paper p-4">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {DASHBOARDS.dealer.offersTitle}
          </h2>
          <ul className="mt-3 divide-y divide-b3-line text-meta">
            {DEMO_OFFERS.map((offer) => (
              <li key={offer.id} className="flex items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-semibold text-b3-ink">{offer.carTitle}</p>
                  <p className="text-caption text-b3-muted">{offer.buyerName}</p>
                </div>
                <span className="font-semibold text-b3-ink">
                  <span className="b3-ltr">{formatEgp(offer.amountEgp)}</span> {COMMON.currency}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Ledger + Team */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-card border border-b3-line bg-b3-paper p-4">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {DASHBOARDS.dealer.ledgerTitle}
          </h2>
          <dl className="mt-3 divide-y divide-b3-line text-meta">
            <div className="flex justify-between py-2.5">
              <dt className="text-b3-muted">إجمالي الهامش المسجّل</dt>
              <dd data-placeholder="true" className="b3-placeholder-text font-semibold">
                {PLACEHOLDER.tbd}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-b3-muted">نسبة العمولة المتفق عليها</dt>
              <dd data-placeholder="true" className="b3-placeholder-text font-semibold">
                {PLACEHOLDER.tbd}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-card border border-b3-line bg-b3-paper p-4">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {DASHBOARDS.dealer.teamTitle}
          </h2>
          <ul className="mt-3 divide-y divide-b3-line text-meta">
            {DEMO_DEALER.members.map((m) => (
              <li key={m.id} className="flex items-center justify-between py-2.5">
                <span className="font-semibold text-b3-ink">{m.name}</span>
                <span className="text-caption text-b3-muted">{m.role}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
