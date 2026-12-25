# Be3ly Car — Spec Audit Checklist

Legend: `DONE` | `PARTIAL` | `MISSING` | `WRONG`

## Design Tokens & Global Styles
1. [DONE] CSS variable `--b3-red: #C0111F` defined in `src/app/globals.css`
2. [DONE] CSS variable `--b3-red-deep: #8E0C17` defined in `src/app/globals.css`
3. [DONE] CSS variable `--b3-ink: #14161A` defined in `src/app/globals.css`
4. [DONE] CSS variable `--b3-muted: #6C6A67` defined in `src/app/globals.css`
5. [DONE] CSS variable `--b3-line: #E4E1DC` defined in `src/app/globals.css`
6. [DONE] CSS variable `--b3-ground: #F4F2EF` defined in `src/app/globals.css`
7. [DONE] CSS variable `--b3-paper: #FFFFFF` defined in `src/app/globals.css`
8. [DONE] CSS variable `--b3-ok: #1F7A4D` defined in `src/app/globals.css`
9. [DONE] No gradients anywhere in CSS or components
10. [DONE] No `backdrop-blur`, glass blur, glow, or coloured mesh anywhere
11. [DONE] No `rounded-full` on containers
12. [DONE] Only one shadow in the entire product (bottom sheet elevation `.b3-sheet-elevation`)
13. [DONE] Body font `IBM Plex Sans Arabic` weights 400/600 loaded in `src/app/layout.tsx`
14. [DONE] Display font `Almarai` weight 800 loaded in `src/app/layout.tsx`
15. [DONE] Phone type scale tokens configured (`12`, `14`, `16`, `20`, `26`, `34`)
16. [DONE] Body line height `1.7` and display line height `1.25`
17. [DONE] Letter-spacing `0` (never negative for Arabic)
18. [DONE] Radius tokens: cards `14px`, controls `10px`, chips `8px`, sheets `20px` top only
19. [DONE] `dir="rtl" lang="ar"` set on `<html>` element
20. [WRONG] Logical CSS properties only (`border-inline-end` in `src/components/CarDetailClient.tsx` is invalid Tailwind v3; must be `border-e`)
21. [DONE] Phone numbers, prices, years, km, and VINs isolated with `dir="ltr"` / `.b3-ltr`
22. [DONE] Minimum tap target `44px` via `.b3-tap` on interactive controls
23. [DONE] Horizontal overflow prevented on `html` and `body` for 320px viewports
24. [WRONG] Lucide icons must all be `20px` stroke `1.5` (multiple `size={16}` hits in `CarCard.tsx`, `CarDetailClient.tsx`, `ShowroomClient.tsx`, `page.tsx`, `dealers/page.tsx`, `dashboard/seller/page.tsx`)

## Shared Layout & Components
25. [DONE] `BrandMark` renders red AR monogram on charcoal with white `BE3LY CAR` wordmark
26. [DONE] `SiteHeader` renders logo, desktop navigation, phone `01152275979`, and login button
27. [DONE] `BottomNav` on mobile shows exactly: الرئيسية، دور، بيع عربيتك، حسابي
28. [DONE] `SiteFooter` displays company description, tagline, location, phone, links, and demo disclaimer
29. [DONE] `BottomSheet` component uses top-20px radius and the single allowed elevation
30. [DONE] `CarCard` displays 4:3 photo area (never square or circle)
31. [DONE] `CarCard` displays price at `20px` / `800` on start edge
32. [DONE] `CarCard` displays title at `16px` / `600`
33. [DONE] `CarCard` displays `14px` muted meta line with middot separators (year, km, gearbox, area)
34. [WRONG] `CarCard` seller type label uses hairline underline and says `بيعلي / معرض موثّق / تاجر / صاحب العربية` (`be3lyShort` currently renders `بتبيعها إحنا` instead of `بيعلي`)
35. [DONE] `CarCard` displays `44x44` save control on end edge backed by device `localStorage`
36. [DONE] `CarCard` shows inspection status or plain `من غير فحص` line without tapping
37. [WRONG] `CarCard` shows market comparison claim (`أقل من السوق`) only with the comparison behind it visible (currently hides the price range inside the listing page)
38. [DONE] `CarCard` displays visible `مثال للتوضيح` label for `isDemo: true` records
39. [DONE] `CarsCatalog` has a single search field with inline text suggestions (no modal on open)
40. [DONE] `CarsCatalog` sticky filter bar scrolls horizontally under header
41. [DONE] `CarsCatalog` filter chips carry computed counts (`مستعمل X`, `زيرو X`, etc.)
42. [DONE] `CarsCatalog` active filter chip renders in ink with paper text
43. [DONE] `CarsCatalog` renders `مسح` chip at end only when a filter is active
44. [DONE] `CarsCatalog` renders result count as text above the grid
45. [DONE] `CarsCatalog` handles empty search/filter state cleanly

## Routes
46. [DONE] Route `/` implemented in `src/app/page.tsx`
47. [DONE] Route `/cars` implemented in `src/app/cars/page.tsx`
48. [DONE] Route `/cars/[id]` implemented in `src/app/cars/[id]/page.tsx`
49. [DONE] Route `/sell` implemented in `src/app/sell/page.tsx`
50. [DONE] Route `/sell/plan/[id]` implemented in `src/app/sell/plan/[id]/page.tsx`
51. [DONE] Route `/dealers` implemented in `src/app/dealers/page.tsx`
52. [DONE] Route `/showrooms/[slug]` implemented in `src/app/showrooms/[slug]/page.tsx`
53. [DONE] Route `/dashboard/seller` implemented in `src/app/dashboard/seller/page.tsx`
54. [DONE] Route `/dashboard/dealer` implemented in `src/app/dashboard/dealer/page.tsx`
55. [DONE] Route `/dashboard/showroom` implemented in `src/app/dashboard/showroom/page.tsx`
56. [DONE] Route `/login` implemented in `src/app/login/page.tsx`
57. [DONE] Custom 404 page implemented in `src/app/not-found.tsx`

## Buyer Features & Listing Page
58. [DONE] Buyer can browse, search, and filter without an account
59. [DONE] Buyer can open a listing and save to device shortlist without an account
60. [DONE] Buyer reveals seller contact once on one tap with no signup or phone gate
61. [DONE] Buyer can request an inspection via bottom sheet
62. [DONE] Buyer can request finance (installment) via bottom sheet on eligible cars
63. [DONE] Buyer can report a listing via bottom sheet
64. [MISSING] Buyer with-account UI for saved searches (`SavedSearch`), alerts, and inquiry history
65. [DONE] Listing page gallery displays photo counter (`صورة X من Y`)
66. [DONE] Listing page displays six-cell specs grid
67. [DONE] Listing page condition block displays inspection report or plain `no inspection` line
68. [DONE] Listing page displays seller block with verified mark when earned
69. [DONE] Listing page shows primary `كلّم على واتساب` and secondary `احجز معاينة` actions
70. [DONE] Listing page displays safety note (`متعاملش مع حد بره بيعلي كار...`)
71. [DONE] Sold cars stay visible marked `اتباعت` with final price (and note about 7-day window)

## Customer-Seller Features
72. [DONE] `/sell` offers both routes on one screen: self-listing (`نزّلها بنفسك`) and managed (`بيعوهالي`)
73. [DONE] Self-listing route collects car details, photos upload, papers upload, and desired price
74. [DONE] Managed route collects car details, photos upload, papers upload, and pickup/inspection date
75. [DONE] Subscription packages modeled as data with `يُحدَّد` and `data-placeholder="true"`
76. [DONE] Seller dashboard displays views, saves, inquiries, offers, and inspection result
77. [DONE] Seller dashboard displays all six statuses (`مستلمة، تحت الفحص، منشورة، عليها عرض، اتباعت، مسحوبة`)
78. [DONE] Seller dashboard always shows who holds the car (`holderName`) and what happens next (`nextStepAr`)

## Dealer Features
79. [DONE] Dealer dashboard supports bulk listing by CSV file input
80. [DONE] Dealer dashboard supports repeated draft car form rows
81. [DONE] Dealer dashboard displays lead inbox
82. [DONE] Dealer dashboard displays offers list
83. [DONE] Dealer dashboard displays margin and commission ledger with `يُحدَّد` placeholders
84. [DONE] Dealer dashboard displays team members with roles
85. [DONE] Dealer dashboard stock view filters `منشورة`, `محجوزة`, `اتباعت`

## Showroom Features
86. [DONE] Showroom page renders cover, name, and earned verified mark
87. [DONE] Showroom page renders branches with map links and opening hours
88. [DONE] Showroom page renders inventory grid and contact action
89. [PARTIAL] Showroom page renders offers strip visibly without hiding offers behind a tab (`ShowroomClient.tsx` currently puts offers inside a tab only)
90. [DONE] Showroom page renders staff list
91. [PARTIAL] Showroom dashboard renders verification status, inventory summary, response time, and offers (`staff` list and offers edit controls not yet shown on `/dashboard/showroom`)

## Data Model, Seed Data & Content Rules
92. [DONE] TypeScript types exported for `Car`, `CarPhoto`, `Inspection`, `Seller`, `Dealer`, `Showroom`, `Plan`, `Lead`, `Offer`, `SavedSearch`
93. [DONE] 12 Egyptian car models seeded (`Corolla`, `Elantra`, `MG ZS`, `Sunny`, `Tucson`, `Cerato`) with `isDemo: true`
94. [DONE] All Arabic copy centralized in `src/lib/strings.ts`
95. [DONE] `README.md` lists every placeholder, every route, and how to replace demo data
96. [DONE] Hero is specific to Be3ly Car's model (one line Egyptian Arabic, next-step subtitle, single primary button, no `أكبر منصة` / `أول منصة`)
97. [DONE] No banned AI copy (`حلول متكاملة`, `رحلة العميل`, `تجربة استثنائية`, `أحدث التقنيات`, `نحن نقدم`, `اكتشف`)
98. [DONE] No emoji used as icons
99. [DONE] No fake stock photos of unrelated cars or smiling people
100. [WRONG] No invented phone numbers or response-time claims (demo files contain fake phones like `01000000000`, `01200000000`, `01500000000`, `01011111111` and invented `"بيرد في أقل من ساعة"` instead of `يُحدَّد` placeholders)
