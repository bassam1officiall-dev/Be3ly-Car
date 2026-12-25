import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { DEMO_CARS } from "@/data/cars";
import { DEMO_SHOWROOMS } from "@/data/showrooms";
import { DASHBOARDS, PLACEHOLDER, SHOWROOM_PAGE } from "@/lib/strings";

export default function ShowroomDashboardPage() {
  const showroom = DEMO_SHOWROOMS[0];
  const showroomCars = DEMO_CARS.filter((c) => c.seller.showroomSlug === showroom.slug);
  const availableCount = showroomCars.filter((c) => c.status !== "sold").length;
  const soldCount = showroomCars.filter((c) => c.status === "sold").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-hero font-extrabold text-b3-ink">
            {DASHBOARDS.showroom.title}
          </h1>
          <p className="mt-1 text-body text-b3-muted">{showroom.name}</p>
        </div>
        <span className="rounded-chip border border-b3-line bg-b3-paper px-2.5 py-1 text-caption text-b3-muted">
          {PLACEHOLDER.demoLabel}
        </span>
      </div>

      {/* Verification status */}
      <section className="mt-6 rounded-card border border-b3-line bg-b3-paper p-4 md:p-5">
        <h2 className="font-display text-card-title font-extrabold text-b3-ink">
          {DASHBOARDS.showroom.verificationTitle}
        </h2>
        <p className="mt-2 inline-flex items-center gap-1.5 text-meta font-semibold text-b3-ok">
          <CheckCircle2 size={20} strokeWidth={1.5} aria-hidden="true" />
          <span>{SHOWROOM_PAGE.verifiedBadge} · {showroom.verificationNote}</span>
        </p>
        <div className="mt-4">
          <Link
            href={`/showrooms/${showroom.slug}`}
            className="b3-tap inline-flex items-center justify-center rounded-control border border-b3-ink px-4 text-meta font-semibold text-b3-ink"
          >
            عرض صفحة المعرض العامة
          </Link>
        </div>
      </section>

      {/* Analytics summary (computed from demo records) */}
      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="rounded-card border border-b3-line bg-b3-paper p-4">
          <p className="text-caption text-b3-muted">المتاح</p>
          <p className="b3-ltr mt-1 font-display text-section font-extrabold text-b3-ink text-start">
            {availableCount}
          </p>
        </div>
        <div className="rounded-card border border-b3-line bg-b3-paper p-4">
          <p className="text-caption text-b3-muted">اتباعت</p>
          <p className="b3-ltr mt-1 font-display text-section font-extrabold text-b3-ink text-start">
            {soldCount}
          </p>
        </div>
        <div className="rounded-card border border-b3-line bg-b3-paper p-4">
          <p className="text-caption text-b3-muted">الفروع</p>
          <p className="b3-ltr mt-1 font-display text-section font-extrabold text-b3-ink text-start">
            {showroom.branches.length}
          </p>
        </div>
        <div className="rounded-card border border-b3-line bg-b3-paper p-4">
          <p className="text-caption text-b3-muted">زمن الرد</p>
          <p className="mt-1 text-meta font-semibold text-b3-ink">
            {showroom.responseTimeText}
          </p>
        </div>
      </section>

      {/* Offers */}
      <section className="mt-6 rounded-card border border-b3-line bg-b3-paper p-4 md:p-5">
        <h2 className="font-display text-card-title font-extrabold text-b3-ink">
          {DASHBOARDS.showroom.offersEditorTitle}
        </h2>
        <ul className="mt-3 divide-y divide-b3-line">
          {showroom.offers.map((offer) => (
            <li key={offer.id} className="py-3">
              <p className="text-body font-semibold text-b3-ink">{offer.title}</p>
              <p className="text-meta text-b3-muted">{offer.summary}</p>
              <p className="mt-0.5 text-caption text-b3-muted">
                ساري حتى:{" "}
                <span data-placeholder="true" className="b3-placeholder-text text-b3-ink">
                  {offer.validUntilLabel}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
