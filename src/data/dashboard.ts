import type { Lead, Offer } from "@/types";

export const DEMO_LEADS: Lead[] = [
  {
    id: "l1",
    isDemo: true,
    carId: "corolla-2022-be3ly",
    carTitle: "تويوتا كورولا 2022 أوتوماتيك",
    buyerName: "مصطفى ع.",
    buyerPhone: "01011111111",
    channel: "inspection",
    message: "عايز أحجز معاينة يوم السبت الصبح.",
    createdAt: "2026-12-24",
    status: "scheduled",
  },
  {
    id: "l2",
    isDemo: true,
    carId: "mg-zs-2023-be3ly",
    carTitle: "إم جي MG ZS 2023 أوتوماتيك",
    buyerName: "سارة م.",
    buyerPhone: "01222222222",
    channel: "finance",
    message: "محتاجة تفاصيل التقسيط مقدم 20% على 3 سنين.",
    createdAt: "2026-12-24",
    status: "new",
  },
  {
    id: "l3",
    isDemo: true,
    carId: "cerato-2020-dealer",
    carTitle: "كيا سيراتو 2020 أوتوماتيك",
    buyerName: "هاني ك.",
    buyerPhone: "01133333333",
    channel: "whatsapp",
    message: "لو فك الحجز كلموني.",
    createdAt: "2026-12-23",
    status: "contacted",
  },
];

export const DEMO_OFFERS: Offer[] = [
  {
    id: "o1",
    isDemo: true,
    carId: "mg-zs-2023-be3ly",
    carTitle: "إم جي MG ZS 2023 أوتوماتيك",
    buyerName: "خالد ف.",
    amountEgp: 945000,
    createdAt: "2026-12-24",
    status: "pending",
  },
  {
    id: "o2",
    isDemo: true,
    carId: "corolla-2022-be3ly",
    carTitle: "تويوتا كورولا 2022 أوتوماتيك",
    buyerName: "رامي س.",
    amountEgp: 1210000,
    createdAt: "2026-12-22",
    status: "pending",
  },
];
