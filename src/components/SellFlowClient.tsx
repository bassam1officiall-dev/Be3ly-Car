"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import type { Plan } from "@/types";
import { COMMON, SELL_PAGE } from "@/lib/strings";

interface SellFlowClientProps {
  plans: Plan[];
  initialRoute?: "self" | "managed";
}

export function SellFlowClient({ plans, initialRoute = "managed" }: SellFlowClientProps) {
  const [route, setRoute] = useState<"self" | "managed">(initialRoute);
  const [photoCount, setPhotoCount] = useState(0);
  const [paperCount, setPaperCount] = useState(0);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const visiblePlans = plans.filter((p) => p.routeType === "self" || p.routeType === "managed");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage(
      route === "self" ? SELL_PAGE.form.successSelf : SELL_PAGE.form.successManaged
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <h1 className="font-display text-hero font-extrabold text-b3-ink">
        {SELL_PAGE.title}
      </h1>
      <p className="mt-2 max-w-2xl text-body text-b3-muted">{SELL_PAGE.subtitle}</p>

      {/* Two routes on one screen */}
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setRoute("managed");
            setSubmittedMessage(null);
          }}
          className={`rounded-card border p-4 text-start ${
            route === "managed"
              ? "border-b3-ink bg-b3-paper"
              : "border-b3-line bg-b3-ground"
          }`}
        >
          <p className="text-caption font-semibold text-b3-red">
            {route === "managed" ? "الاختيار الحالي" : "اشتراك"}
          </p>
          <h2 className="mt-1 font-display text-card-title font-extrabold text-b3-ink">
            {SELL_PAGE.routeManagedTitle}
          </h2>
          <p className="mt-1 text-meta text-b3-muted">{SELL_PAGE.routeManagedBody}</p>
        </button>

        <button
          type="button"
          onClick={() => {
            setRoute("self");
            setSubmittedMessage(null);
          }}
          className={`rounded-card border p-4 text-start ${
            route === "self"
              ? "border-b3-ink bg-b3-paper"
              : "border-b3-line bg-b3-ground"
          }`}
        >
          <p className="text-caption font-semibold text-b3-muted">
            {route === "self" ? "الاختيار الحالي" : "نشر مباشر"}
          </p>
          <h2 className="mt-1 font-display text-card-title font-extrabold text-b3-ink">
            {SELL_PAGE.routeSelfTitle}
          </h2>
          <p className="mt-1 text-meta text-b3-muted">{SELL_PAGE.routeSelfBody}</p>
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-card border border-b3-line bg-b3-paper p-4 md:p-6"
      >
        <h2 className="font-display text-card-title font-extrabold text-b3-ink">
          {route === "managed" ? SELL_PAGE.routeManagedTitle : SELL_PAGE.routeSelfTitle}
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.make}</label>
            <input
              required
              type="text"
              placeholder="مثال: تويوتا"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.model}</label>
            <input
              required
              type="text"
              placeholder="مثال: كورولا"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.year}</label>
            <input
              required
              type="number"
              min={1990}
              max={2027}
              dir="ltr"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.km}</label>
            <input
              required
              type="number"
              min={0}
              dir="ltr"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.gearbox}</label>
            <select className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body">
              <option value="automatic">{COMMON.automatic}</option>
              <option value="manual">{COMMON.manual}</option>
            </select>
          </div>
          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.city}</label>
            <input
              required
              type="text"
              placeholder="مثال: القاهرة الجديدة"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>

          {route === "self" ? (
            <div>
              <label className="block text-meta text-b3-ink">{SELL_PAGE.form.price}</label>
              <input
                required
                type="number"
                min={10000}
                dir="ltr"
                className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
              />
            </div>
          ) : (
            <div>
              <label className="block text-meta text-b3-ink">{SELL_PAGE.form.pickupDate}</label>
              <input
                required
                type="date"
                className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
              />
            </div>
          )}

          <div>
            <label className="block text-meta text-b3-ink">{SELL_PAGE.form.phone}</label>
            <input
              required
              type="tel"
              dir="ltr"
              className="b3-tap mt-1 w-full rounded-control border border-b3-line bg-b3-ground px-3 text-body"
            />
          </div>
        </div>

        {/* Upload inputs */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-between rounded-control border border-dashed border-b3-muted bg-b3-ground p-3">
            <span className="inline-flex items-center gap-2 text-meta text-b3-ink">
              <Upload size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>{SELL_PAGE.form.photosUpload}</span>
            </span>
            <span className="text-caption text-b3-muted">
              {photoCount > 0 ? `${photoCount} ملف` : "اختار صور"}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => setPhotoCount(e.target.files?.length ?? 0)}
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between rounded-control border border-dashed border-b3-muted bg-b3-ground p-3">
            <span className="inline-flex items-center gap-2 text-meta text-b3-ink">
              <Upload size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>{SELL_PAGE.form.papersUpload}</span>
            </span>
            <span className="text-caption text-b3-muted">
              {paperCount > 0 ? `${paperCount} ملف` : "اختار صور"}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => setPaperCount(e.target.files?.length ?? 0)}
            />
          </label>
        </div>

        <button
          type="submit"
          className="b3-tap mt-5 w-full rounded-control bg-b3-red px-6 py-3 text-body font-semibold text-b3-paper hover:bg-b3-red-deep md:w-auto"
        >
          {route === "managed" ? SELL_PAGE.form.submitManaged : SELL_PAGE.form.submitSelf}
        </button>

        {submittedMessage && (
          <p className="mt-4 rounded-control border border-b3-ok bg-b3-ground p-3 text-meta text-b3-ok">
            {submittedMessage}
          </p>
        )}
      </form>

      {/* Plans rendered as data with data-placeholder */}
      <section className="mt-8 border-t border-b3-line pt-8">
        <h2 className="font-display text-section font-extrabold text-b3-ink">
          {SELL_PAGE.plansTitle}
        </h2>
        <p className="mt-1 text-meta text-b3-muted">{SELL_PAGE.plansNote}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {visiblePlans.map((plan) => (
            <article
              key={plan.id}
              className="rounded-card border border-b3-line bg-b3-paper p-4"
            >
              <h3 className="font-display text-card-title font-extrabold text-b3-ink">
                {plan.nameAr}
              </h3>
              <p className="mt-1 text-meta text-b3-muted">{plan.summaryAr}</p>

              <dl className="mt-4 grid grid-cols-2 gap-y-2 border-y border-b3-line py-3 text-meta">
                <dt className="text-b3-muted">{SELL_PAGE.fields.price}</dt>
                <dd className="font-semibold text-b3-ink">
                  <span data-placeholder="true" className="b3-placeholder-text">
                    {plan.priceLabel}
                  </span>
                </dd>

                <dt className="text-b3-muted">{SELL_PAGE.fields.commission}</dt>
                <dd className="font-semibold text-b3-ink">
                  <span data-placeholder="true" className="b3-placeholder-text">
                    {plan.commissionLabel}
                  </span>
                </dd>

                <dt className="text-b3-muted">{SELL_PAGE.fields.days}</dt>
                <dd className="font-semibold text-b3-ink">
                  <span data-placeholder="true" className="b3-placeholder-text">
                    {plan.daysLabel}
                  </span>
                </dd>

                <dt className="text-b3-muted">{SELL_PAGE.fields.whoSells}</dt>
                <dd className="font-semibold text-b3-ink">{plan.whoSellsAr}</dd>
              </dl>

              <Link
                href={`/sell/plan/${plan.id}`}
                className="b3-tap mt-4 inline-flex w-full items-center justify-center rounded-control border border-b3-ink text-meta font-semibold text-b3-ink hover:bg-b3-ground"
              >
                {SELL_PAGE.viewPlan}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
