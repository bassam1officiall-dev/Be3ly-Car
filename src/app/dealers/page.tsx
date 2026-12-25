import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { DEMO_SHOWROOMS } from "@/data/showrooms";
import { DEMO_CARS } from "@/data/cars";
import { DEALERS_PAGE, PLACEHOLDER, SHOWROOM_PAGE } from "@/lib/strings";

export default function DealersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
      <h1 className="font-display text-hero font-extrabold text-b3-ink">
        {DEALERS_PAGE.title}
      </h1>
      <p className="mt-2 max-w-2xl text-body text-b3-muted">{DEALERS_PAGE.subtitle}</p>

      <section className="mt-6">
        <h2 className="font-display text-section font-extrabold text-b3-ink">
          {DEALERS_PAGE.verifiedShowroomsTitle}
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {DEMO_SHOWROOMS.map((sr) => {
            const count = DEMO_CARS.filter(
              (c) => c.seller.showroomSlug === sr.slug && c.status !== "sold"
            ).length;
            return (
              <article
                key={sr.slug}
                className="overflow-hidden rounded-card border border-b3-line bg-b3-paper"
              >
                <div
                  className="flex h-36 items-center justify-center border-b border-b3-line text-meta text-b3-muted"
                  style={{ backgroundColor: "var(--b3-photo-surface)" }}
                >
                  {sr.coverLabel}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-card-title font-extrabold text-b3-ink">
                      {sr.name}
                    </h3>
                    <span className="rounded-chip border border-b3-line px-2 py-0.5 text-caption text-b3-muted">
                      {PLACEHOLDER.demoLabel}
                    </span>
                  </div>
                  <p className="mt-1 inline-flex flex-wrap items-center gap-1.5 text-caption font-semibold text-b3-ok">
                    <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{SHOWROOM_PAGE.verifiedBadge}</span>
                    <span>·</span>
                    <span>
                      <span className="b3-ltr">{sr.branches.length}</span>{" "}
                      {SHOWROOM_PAGE.branchesLabel}
                    </span>
                    <span>·</span>
                    <span>{sr.responseTimeText}</span>
                  </p>
                  <p className="mt-1 text-meta text-b3-muted">
                    {sr.branches.map((b) => b.city).join(" · ")} ·{" "}
                    <span className="b3-ltr">{count}</span> عربية متاحة
                  </p>
                  <Link
                    href={`/showrooms/${sr.slug}`}
                    className="b3-tap mt-4 inline-flex w-full items-center justify-center rounded-control border border-b3-ink text-meta font-semibold text-b3-ink hover:bg-b3-ground"
                  >
                    {DEALERS_PAGE.openShowroom}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-8 rounded-card border border-b3-line bg-b3-paper p-5 md:p-6">
        <h2 className="font-display text-card-title font-extrabold text-b3-ink">
          {DEALERS_PAGE.dealerCtaTitle}
        </h2>
        <p className="mt-1 max-w-2xl text-meta text-b3-muted">
          {DEALERS_PAGE.dealerCtaBody}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/dashboard/dealer"
            className="b3-tap inline-flex items-center justify-center rounded-control bg-b3-ink px-5 text-meta font-semibold text-b3-paper"
          >
            {DEALERS_PAGE.dealerDashLink}
          </Link>
          <Link
            href="/dashboard/showroom"
            className="b3-tap inline-flex items-center justify-center rounded-control border border-b3-ink px-5 text-meta font-semibold text-b3-ink"
          >
            {DEALERS_PAGE.showroomDashLink}
          </Link>
        </div>
      </section>
    </div>
  );
}
