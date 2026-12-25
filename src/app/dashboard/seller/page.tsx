import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { DEMO_CARS } from "@/data/cars";
import { DEMO_OFFERS } from "@/data/dashboard";
import { formatEgp, formatListingStatus } from "@/lib/format";
import { COMMON, DASHBOARDS, LISTING_STATUS_LABELS, PLACEHOLDER } from "@/lib/strings";

const PIPELINE: Array<keyof typeof LISTING_STATUS_LABELS> = [
  "received",
  "under_inspection",
  "published",
  "has_offer",
  "sold",
  "withdrawn",
];

export default function SellerDashboardPage() {
  const sellerCars = DEMO_CARS.filter((c) => c.seller.type === "be3ly");

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-hero font-extrabold text-b3-ink">
            {DASHBOARDS.seller.title}
          </h1>
          <p className="mt-1 text-body text-b3-muted">{DASHBOARDS.seller.subtitle}</p>
        </div>
        <span className="rounded-chip border border-b3-line bg-b3-paper px-2.5 py-1 text-caption text-b3-muted">
          {PLACEHOLDER.demoLabel}
        </span>
      </div>

      {/* Status pipeline legend */}
      <div className="mt-4 flex flex-wrap gap-2">
        {PIPELINE.map((status) => (
          <span
            key={status}
            className="rounded-chip border border-b3-line bg-b3-paper px-2.5 py-1 text-caption text-b3-ink"
          >
            {LISTING_STATUS_LABELS[status]}
          </span>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {sellerCars.map((car) => {
          const carOffers = DEMO_OFFERS.filter((o) => o.carId === car.id);
          return (
            <article
              key={car.id}
              className="rounded-card border border-b3-line bg-b3-paper p-4 md:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Link
                    href={`/cars/${car.id}`}
                    className="font-display text-card-title font-extrabold text-b3-ink hover:text-b3-red"
                  >
                    {car.titleAr}
                  </Link>
                  <p className="mt-0.5 text-meta text-b3-muted">
                    <span className="b3-ltr">{formatEgp(car.priceEgp)}</span> {COMMON.currency} ·{" "}
                    {car.area}
                  </p>
                </div>

                <span
                  className={`rounded-chip px-3 py-1 text-caption font-semibold ${
                    car.status === "sold"
                      ? "bg-b3-ink text-b3-paper"
                      : car.status === "has_offer"
                        ? "bg-b3-red text-b3-paper"
                        : "border border-b3-ink text-b3-ink"
                  }`}
                >
                  {formatListingStatus(car.status)}
                </span>
              </div>

              {/* Mandatory: who holds the car + next step */}
              <div className="mt-4 grid grid-cols-1 gap-3 border-y border-b3-line py-3 md:grid-cols-2">
                <div>
                  <p className="text-caption text-b3-muted">
                    {DASHBOARDS.seller.holderLabel}
                  </p>
                  <p className="text-meta font-semibold text-b3-ink">
                    {car.holderName || "فريق بيعلي كار"}
                  </p>
                </div>
                <div>
                  <p className="text-caption text-b3-muted">
                    {DASHBOARDS.seller.nextStepLabel}
                  </p>
                  <p className="text-meta font-semibold text-b3-ink">
                    {car.nextStepAr || "مراجعة الفريق وتحديث الحالة"}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                <div className="rounded-control bg-b3-ground p-3">
                  <p className="text-caption text-b3-muted">{DASHBOARDS.seller.views}</p>
                  <p className="b3-ltr text-card-title font-extrabold text-b3-ink text-start">
                    {car.viewsCount ?? PLACEHOLDER.tbd}
                  </p>
                </div>
                <div className="rounded-control bg-b3-ground p-3">
                  <p className="text-caption text-b3-muted">{DASHBOARDS.seller.saves}</p>
                  <p className="b3-ltr text-card-title font-extrabold text-b3-ink text-start">
                    {car.savesCount ?? PLACEHOLDER.tbd}
                  </p>
                </div>
                <div className="rounded-control bg-b3-ground p-3">
                  <p className="text-caption text-b3-muted">{DASHBOARDS.seller.inquiries}</p>
                  <p className="b3-ltr text-card-title font-extrabold text-b3-ink text-start">
                    {car.inquiriesCount ?? PLACEHOLDER.tbd}
                  </p>
                </div>
                <div className="rounded-control bg-b3-ground p-3">
                  <p className="text-caption text-b3-muted">{DASHBOARDS.seller.offers}</p>
                  <p className="b3-ltr text-card-title font-extrabold text-b3-ink text-start">
                    {carOffers.length}
                  </p>
                </div>
              </div>

              {/* Inspection status */}
              <div className="mt-3 text-meta">
                <span className="text-b3-muted">{DASHBOARDS.seller.inspectionResult}: </span>
                {car.inspection.status === "passed" ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-b3-ok">
                    <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{car.inspection.summary}</span>
                  </span>
                ) : (
                  <span className="text-b3-ink">{car.inspection.summary}</span>
                )}
              </div>

              {/* Offers list */}
              {carOffers.length > 0 && (
                <div className="mt-3 border-t border-b3-line pt-3">
                  <p className="text-caption font-semibold text-b3-muted">
                    {DASHBOARDS.seller.offers}
                  </p>
                  <ul className="mt-1 space-y-1 text-meta">
                    {carOffers.map((offer) => (
                      <li key={offer.id} className="flex items-center justify-between gap-2">
                        <span>{offer.buyerName}</span>
                        <span className="font-semibold text-b3-ink">
                          <span className="b3-ltr">{formatEgp(offer.amountEgp)}</span>{" "}
                          {COMMON.currency}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
