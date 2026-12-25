import type { Dealer, Showroom } from "@/types";

export const DEMO_SHOWROOMS: Showroom[] = [
  {
    slug: "nile-motors",
    isDemo: true,
    name: "معرض النيل للسيارات",
    logoText: "النيل",
    verified: true,
    verificationNote: "اتراجع السجل التجاري وعناوين الفروع (مثال للتوضيح).",
    responseTimeText: "بيرد في أقل من ساعة",
    coverLabel: "غلاف المعرض",
    soldCountDemo: 12,
    about: "معرض تجريبي لعرض شكل صفحة المعارض الموثّقة على بيعلي كار.",
    branches: [
      {
        id: "b1",
        name: "فرع مدينة نصر",
        address: "شارع مكرم عبيد (عنوان تجريبي)",
        city: "مدينة نصر",
        mapUrl: "https://maps.google.com/?q=Nasr+City+Cairo",
        hours: "يومياً 11 ص - 10 م",
        phone: "01000000000",
      },
      {
        id: "b2",
        name: "فرع الشيخ زايد",
        address: "المحور المركزي (عنوان تجريبي)",
        city: "الشيخ زايد",
        mapUrl: "https://maps.google.com/?q=Sheikh+Zayed+Egypt",
        hours: "يومياً 12 م - 10 م",
        phone: "01000000001",
      },
      {
        id: "b3",
        name: "فرع التجمع الخامس",
        address: "شارع التسعين الشمالي (عنوان تجريبي)",
        city: "التجمع الخامس",
        mapUrl: "https://maps.google.com/?q=New+Cairo+Egypt",
        hours: "يومياً 11 ص - 11 م",
        phone: "01000000002",
      },
    ],
    staff: [
      { id: "s1", name: "كريم ح.", role: "مدير مبيعات", phone: "01000000000" },
      { id: "s2", name: "عمر ر.", role: "مسؤول فروع", phone: "01000000001" },
    ],
    offers: [
      {
        id: "of1",
        title: "فحص مبدئي مجاني على عربيات المستعمل المختارة",
        summary: "التفاصيل النهائية بتتأكد في الفرع (عرض تجريبي).",
        validUntilLabel: "يُحدَّد",
        isPlaceholder: true,
      },
      {
        id: "of2",
        title: "تقسيط بمقدم 20% على العربيات المؤهلة",
        summary: "المدة من سنة لـ 5 سنين حسب الموافقة.",
        validUntilLabel: "يُحدَّد",
        isPlaceholder: true,
      },
    ],
  },
];

export const DEMO_DEALER: Dealer = {
  id: "dealer-cairo",
  isDemo: true,
  name: "الشرق أوتو",
  city: "مصر الجديدة",
  phone: "01500000000",
  verified: false,
  members: [
    { id: "m1", name: "طارق ن.", role: "admin", phone: "01500000000" },
    { id: "m2", name: "يوسف أ.", role: "sales", phone: "01500000001" },
    { id: "m3", name: "حسن ع.", role: "inventory", phone: "01500000002" },
  ],
};

export function getShowroomBySlug(slug: string): Showroom | undefined {
  return DEMO_SHOWROOMS.find((s) => s.slug === slug);
}
