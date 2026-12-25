import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { DEMO_CARS } from "@/data/cars";
import { DEMO_SHOWROOMS } from "@/data/showrooms";
import { HomeListings } from "@/components/HomeListings";
import { COMPANY, HERO, HOME, PLACEHOLDER, SHOWROOM_PAGE } from "@/lib/strings";

export default function HomePage() {
  const activeCars = DEMO_CARS.filter(
    (c) => c.status !== "sold" && c.status !== "under_inspection"
  ).slice(0, 5);
  const soldCars = DEMO_CARS.filter((c) => c.status === "sold");
  const primaryShowroom = DEMO_SHOWROOMS[0];

  return (
    <div>
      {/* Hero — specific to Be3ly Car's model: takes the car, photographs it, sells to its own audience */}
      <section className="border-b border-b3-line bg-b3-paper">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-12">
          <p className="text-caption font-semibold text-b3-red">
            {COMPANY.nameAr} · {COMPANY.location}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-hero font-extrabold text-b3-ink md:text-[42px]">
            {HERO.title}
          </h1>
          <p className="mt-3 max-w-2xl text-body text-b3-muted">
            {HERO.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/sell"
              className="b3-tap inline-flex items-center justify-center rounded-control bg-b3-red px-6 text-body font-semibold text-b3-paper hover:bg-b3-red-deep"
            >
              {HERO.cta}
            </Link>
            <Link
              href="/cars"
              className="b3-tap inline-flex items-center gap-1.5 text-meta font-semibold text-b3-ink underline underline-offset-4 hover:text-b3-red"
            >
              <span>{HERO.secondaryLink}</span>
              <ArrowLeft size={20} strokeWidth={1.5} className="ltr:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-4 text-caption text-b3-muted">{HERO.audienceNote}</p>
        </div>
      </section>

      {/* Active listings — asymmetric lead card on larger screens */}
      <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-section font-extrabold text-b3-ink">
              {HOME.latestTitle}
            </h2>
            <p className="mt-1 text-caption text-b3-muted">
              {PLACEHOLDER.demoLabel} · كل الكروت المعروضة بيانات تجريبية.
            </p>
          </div>
          <Link
            href="/cars"
            className="shrink-0 text-meta font-semibold text-b3-ink underline underline-offset-4 hover:text-b3-red"
          >
            {HOME.viewAllCars}
          </Link>
        </div>

        <HomeListings cars={activeCars} allowFeaturedFirst />
      </section>

      {/* Buyer-first differences — plain typographic list, no icons in circles */}
      <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        <div className="border-t border-b3-line pt-8">
          <h2 className="font-display text-section font-extrabold text-b3-ink">
            {HOME.whyTitle}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME.whyItems.map((item) => (
              <div key={item.title} className="border-t border-b3-line pt-3">
                <h3 className="text-body font-semibold text-b3-ink">{item.title}</h3>
                <p className="mt-1 text-meta text-b3-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently sold strip — stays visible 7 days with final price */}
      {soldCars.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
          <div className="mb-4">
            <h2 className="font-display text-section font-extrabold text-b3-ink">
              {HOME.soldTitle}
            </h2>
            <p className="mt-1 text-meta text-b3-muted">{HOME.soldNote}</p>
          </div>
          <HomeListings cars={soldCars} />
        </section>
      )}

      {/* Verified showroom highlight */}
      {primaryShowroom && (
        <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-section font-extrabold text-b3-ink">
              {HOME.showroomTitle}
            </h2>
            <Link
              href="/dealers"
              className="shrink-0 text-meta font-semibold text-b3-ink underline underline-offset-4 hover:text-b3-red"
            >
              {HOME.showroomLink}
            </Link>
          </div>

          <Link
            href={`/showrooms/${primaryShowroom.slug}`}
            className="block overflow-hidden rounded-card border border-b3-line bg-b3-paper hover:border-b3-ink"
          >
            <div
              className="flex h-36 items-center justify-center border-b border-b3-line text-meta text-b3-muted"
              style={{ backgroundColor: "var(--b3-photo-surface)" }}
            >
              {primaryShowroom.coverLabel}
            </div>
            <div className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-card-title font-extrabold text-b3-ink">
                  {primaryShowroom.name}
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
                  <span className="b3-ltr">{primaryShowroom.branches.length}</span>{" "}
                  {SHOWROOM_PAGE.branchesLabel}
                </span>
                <span>·</span>
                <span>{primaryShowroom.responseTimeText}</span>
              </p>
              <p className="mt-1 text-meta text-b3-muted">
                {primaryShowroom.branches.map((b) => b.city).join(" · ")}
              </p>
            </div>
          </Link>
        </section>
      )}

      {/* Sell band + online course note */}
      <section className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-card border border-b3-line bg-b3-ink p-6 text-b3-paper md:col-span-2">
            <h2 className="font-display text-section font-extrabold text-b3-paper">
              {HOME.sellBandTitle}
            </h2>
            <p className="mt-2 max-w-xl text-body text-b3-line">
              {HOME.sellBandBody}
            </p>
            <Link
              href="/sell"
              className="b3-tap mt-4 inline-flex items-center justify-center rounded-control bg-b3-red px-6 text-body font-semibold text-b3-paper hover:bg-b3-red-deep"
            >
              {HOME.sellBandCta}
            </Link>
          </div>

          <div className="rounded-card border border-b3-line bg-b3-paper p-6">
            <h3 className="font-display text-card-title font-extrabold text-b3-ink">
              {HOME.courseNoteTitle}
            </h3>
            <p className="mt-2 text-meta text-b3-muted">{HOME.courseNoteBody}</p>
            <a
              href={`tel:${COMPANY.phone}`}
              className="b3-tap mt-4 inline-flex items-center gap-2 rounded-control border border-b3-ink px-4 text-meta font-semibold text-b3-ink hover:bg-b3-ground"
            >
              <span>{HOME.courseNoteCta}</span>
              <span className="b3-ltr">{COMPANY.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
