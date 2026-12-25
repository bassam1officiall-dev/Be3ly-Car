import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getPlanById, SUBSCRIPTION_PLANS } from "@/data/plans";
import { SELL_PAGE } from "@/lib/strings";

export function generateStaticParams() {
  return SUBSCRIPTION_PLANS.map((plan) => ({ id: plan.id }));
}

export default async function PlanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const plan = getPlanById(id);

  if (!plan) {
    notFound();
  }

  const rows = [
    { label: SELL_PAGE.fields.price, value: plan.priceLabel, placeholder: true },
    { label: SELL_PAGE.fields.listings, value: plan.listingCountLabel, placeholder: true },
    { label: SELL_PAGE.fields.photos, value: plan.photosIncludedLabel, placeholder: true },
    { label: SELL_PAGE.fields.days, value: plan.daysLabel, placeholder: true },
    { label: SELL_PAGE.fields.featured, value: plan.featuredSlotsLabel, placeholder: true },
    { label: SELL_PAGE.fields.commission, value: plan.commissionLabel, placeholder: true },
    { label: SELL_PAGE.fields.whoSells, value: plan.whoSellsAr, placeholder: false },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:px-6 md:py-8">
      <Link
        href="/sell"
        className="b3-tap inline-flex items-center gap-1.5 text-meta text-b3-ink hover:text-b3-red"
      >
        <ArrowRight size={20} strokeWidth={1.5} className="ltr:rotate-180" aria-hidden="true" />
        <span>رجوع لصفحة البيع</span>
      </Link>

      <div className="mt-3 rounded-card border border-b3-line bg-b3-paper p-5 md:p-6">
        <h1 className="font-display text-section font-extrabold text-b3-ink">
          {plan.nameAr}
        </h1>
        <p className="mt-2 text-body text-b3-muted">{plan.summaryAr}</p>

        <dl className="mt-5 divide-y divide-b3-line border-y border-b3-line">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-3 text-meta">
              <dt className="text-b3-muted">{row.label}</dt>
              <dd className="font-semibold text-b3-ink">
                {row.placeholder ? (
                  <span data-placeholder="true" className="b3-placeholder-text">
                    {row.value}
                  </span>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 list-disc space-y-1.5 ps-5 text-meta text-b3-ink">
          {plan.featuresAr.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <Link
          href="/sell"
          className="b3-tap mt-6 flex w-full items-center justify-center rounded-control bg-b3-ink text-body font-semibold text-b3-paper"
        >
          {SELL_PAGE.choosePlan}
        </Link>
      </div>
    </div>
  );
}
