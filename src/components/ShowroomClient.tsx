"use client";

import React, { useState } from "react";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import type { Car, Showroom } from "@/types";
import { CarCard } from "./CarCard";
import { useShortlist } from "@/lib/shortlist";
import { PLACEHOLDER, SHOWROOM_PAGE } from "@/lib/strings";

interface ShowroomClientProps {
  showroom: Showroom;
  cars: Car[];
}

export function ShowroomClient({ showroom, cars }: ShowroomClientProps) {
  const { isSaved, toggleSave } = useShortlist();
  const [tab, setTab] = useState<"available" | "offers" | "sold">("available");

  const availableCars = cars.filter((c) => c.status !== "sold");
  const soldCars = cars.filter((c) => c.status === "sold");

  return (
    <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-6">
      <div className="overflow-hidden rounded-card border border-b3-line bg-b3-paper">
        <div
          className="relative flex h-44 items-center justify-center border-b border-b3-line text-meta text-b3-muted md:h-56"
          style={{ backgroundColor: "var(--b3-photo-surface)" }}
        >
          <span>{showroom.coverLabel}</span>
          <span className="absolute top-3 inset-inline-start-3 rounded-chip border border-b3-line bg-b3-paper px-2 py-0.5 text-caption text-b3-muted">
            {PLACEHOLDER.demoLabel}
          </span>
        </div>

        <div className="p-4 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-section font-extrabold text-b3-ink">
                {showroom.name}
              </h1>
              <p className="mt-1 inline-flex flex-wrap items-center gap-1.5 text-caption font-semibold text-b3-ok">
                <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{SHOWROOM_PAGE.verifiedBadge}</span>
                <span>·</span>
                <span>
                  <span className="b3-ltr">{showroom.branches.length}</span>{" "}
                  {SHOWROOM_PAGE.branchesLabel}
                </span>
                <span>·</span>
                <span>{showroom.responseTimeText}</span>
              </p>
              <p className="mt-1 text-meta text-b3-muted">
                {showroom.branches.map((b) => b.city).join(" · ")}
              </p>
            </div>

            <a
              href={`tel:${showroom.branches[0]?.phone ?? ""}`}
              className="b3-tap inline-flex items-center gap-2 rounded-control bg-b3-ink px-4 text-meta font-semibold text-b3-paper"
            >
              <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>{SHOWROOM_PAGE.contactCta}</span>
            </a>
          </div>

          <p className="mt-3 text-caption text-b3-muted">{showroom.verificationNote}</p>

          {/* Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("available")}
              className={`b3-tap rounded-chip border px-3 text-meta ${
                tab === "available"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {SHOWROOM_PAGE.tabAvailable} <span className="b3-ltr">{availableCars.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("offers")}
              className={`b3-tap rounded-chip border px-3 text-meta ${
                tab === "offers"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {SHOWROOM_PAGE.tabOffers} <span className="b3-ltr">{showroom.offers.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("sold")}
              className={`b3-tap rounded-chip border px-3 text-meta ${
                tab === "sold"
                  ? "border-b3-ink bg-b3-ink text-b3-paper font-semibold"
                  : "border-b3-line bg-b3-paper text-b3-ink"
              }`}
            >
              {SHOWROOM_PAGE.tabSold} <span className="b3-ltr">{soldCars.length}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-5">
        {tab === "available" && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {availableCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                saved={isSaved(car.id)}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        )}

        {tab === "offers" && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {showroom.offers.map((offer) => (
              <div
                key={offer.id}
                className="rounded-card border border-b3-line bg-b3-paper p-4"
              >
                <h2 className="text-body font-semibold text-b3-ink">{offer.title}</h2>
                <p className="mt-1 text-meta text-b3-muted">{offer.summary}</p>
                <p className="mt-2 text-caption text-b3-muted">
                  ساري حتى:{" "}
                  <span data-placeholder="true" className="b3-placeholder-text text-b3-ink">
                    {offer.validUntilLabel}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "sold" && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {soldCars.map((car) => (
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

      {/* Branches + staff */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <section className="rounded-card border border-b3-line bg-b3-paper p-4 md:col-span-2">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {SHOWROOM_PAGE.branchesTitle}
          </h2>
          <div className="mt-3 divide-y divide-b3-line">
            {showroom.branches.map((branch) => (
              <div key={branch.id} className="py-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-body font-semibold text-b3-ink">{branch.name}</p>
                  <p className="text-meta text-b3-muted">{branch.address}</p>
                  <p className="text-caption text-b3-muted">
                    {SHOWROOM_PAGE.hoursLabel} {branch.hours} ·{" "}
                    <span className="b3-ltr">{branch.phone}</span>
                  </p>
                </div>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b3-tap inline-flex items-center gap-1.5 rounded-control border border-b3-line px-3 text-meta text-b3-ink hover:border-b3-ink"
                >
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{SHOWROOM_PAGE.openMap}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-card border border-b3-line bg-b3-paper p-4">
          <h2 className="font-display text-card-title font-extrabold text-b3-ink">
            {SHOWROOM_PAGE.staffTitle}
          </h2>
          <ul className="mt-3 divide-y divide-b3-line">
            {showroom.staff.map((member) => (
              <li key={member.id} className="py-3">
                <p className="text-body font-semibold text-b3-ink">{member.name}</p>
                <p className="text-meta text-b3-muted">{member.role}</p>
                <p className="b3-ltr text-caption text-b3-ink text-start">{member.phone}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
