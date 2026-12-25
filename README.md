# Be3ly Car (بيعلي كار) — Marketplace

Arabic-first, right-to-left (`dir="rtl" lang="ar"`), mobile-first web marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React** (20px, stroke 1.5).

## Brand & Company Facts Used
- Name: **بيعلي كار** (`BE3LY CAR`)
- Activity: تسويق وبيع سيارات للغير، وكورس تجارة سيارات أونلاين
- Phone / WhatsApp: `01152275979`
- Location: القاهرة الجديدة
- Channels: ~`110 ألف` Instagram followers, ~`20 ألف` TikTok followers
- Installment terms (eligible cars): `20%` down payment, `1` to `5` years
- Sold cars stay visible for `7` days with final price marked `اتباعت`, then leave the index.

## Routes
| Route | Role | Purpose |
| --- | --- | --- |
| `/` | Public / Buyer | Be3ly hero, active demo listings, buyer-first differences, sold cars strip, verified showroom highlight, sell CTA & course note |
| `/cars` | Buyer | Single search field with text suggestions, sticky horizontal filter bar with live counts, `مسح` chip, sort, device shortlist (`localStorage`) |
| `/cars/[id]` | Buyer | Gallery with counter, price & market comparison (only when data exists), 6-cell specs grid, inspection/condition block, seller block, one-tap WhatsApp reveal, inspection/finance/report bottom sheets |
| `/sell` | Customer-seller | Two routes on one screen: self-listing (`نزّلها بنفسك`) and managed sale (`بيعوهالي`), file upload selectors, subscription plans |
| `/sell/plan/[id]` | Customer-seller / Dealer / Showroom | Detailed plan view showing placeholder fields (`يُحدَّد`) |
| `/dealers` | Public / Dealer / Showroom | Verified showrooms directory and links to dealer & showroom dashboards |
| `/showrooms/[slug]` | Public / Buyer | Verified showroom public page: cover, verified mark, branches with map links, opening hours, response time, staff, tabs (`المتاح` / `عروض` / `اتباعت`) |
| `/dashboard/seller` | Customer-seller | Status pipeline (`مستلمة، تحت الفحص، منشورة، عليها عرض، اتباعت، مسحوبة`), who holds the car, next step, views/saves/inquiries/offers, inspection result |
| `/dashboard/dealer` | Dealer | Stock tabs (`منشورة، محجوزة، اتباعت`), CSV bulk parser + repeated draft form, leads inbox, offers, margin & commission ledger placeholders, team roles |
| `/dashboard/showroom` | Showroom | Verification status, inventory summary, response time, offers list |
| `/login` | All | Phone login placeholder + demo role switcher |

## Placeholders (`data-placeholder="true"` / `يُحدَّد`)
None of the pricing, commission percentages, listing quotas, photo quotas, durations, featured slots, or legal/offer expiry terms are invented. Replace them when Be3ly Car supplies official values:
- `src/data/plans.ts` — `priceLabel`, `listingCountLabel`, `photosIncludedLabel`, `daysLabel`, `featuredSlotsLabel`, `commissionLabel`
- `src/data/showrooms.ts` — showroom offer `validUntilLabel`
- `src/app/dashboard/dealer/page.tsx` — total margin & commission ledger values
- `src/app/dashboard/seller/page.tsx` — fallback `يُحدَّد` when a metric is unset

## Replacing Demo Data
All demo records carry `isDemo: true` and render a visible `مثال للتوضيح` label.
1. **Cars**: Replace `DEMO_CARS` in `src/data/cars.ts` with your API/database query. Replace `url: null` in `photos` with real photographed URLs of each specific car.
2. **Showrooms & Dealer**: Replace `DEMO_SHOWROOMS` and `DEMO_DEALER` in `src/data/showrooms.ts`.
3. **Leads & Offers**: Replace `DEMO_LEADS` and `DEMO_OFFERS` in `src/data/dashboard.ts`.
4. **Arabic Copy**: All UI strings live in `src/lib/strings.ts`.
5. **Shortlist**: Device-only shortlist uses `localStorage` key `b3_shortlist_ids_v1` in `src/lib/shortlist.ts`.

## Local Setup
```bash
npm install
npm run dev
# Production build
npm run build
npm start
```
