import type { Plan } from "@/types";
import { PLACEHOLDER } from "@/lib/strings";

export const SUBSCRIPTION_PLANS: Plan[] = [
  {
    id: "self-basic",
    routeType: "self",
    nameAr: "إعلان فردي — نزّلها بنفسك",
    summaryAr: "إنت بتملا البيانات وترفع الصور والورق، والمشترين بيكلموك مباشرة.",
    whoSellsAr: "صاحب العربية",
    priceLabel: PLACEHOLDER.tbd,
    listingCountLabel: PLACEHOLDER.tbd,
    photosIncludedLabel: PLACEHOLDER.tbd,
    daysLabel: PLACEHOLDER.tbd,
    featuredSlotsLabel: PLACEHOLDER.tbd,
    commissionLabel: PLACEHOLDER.tbd,
    featuresAr: [
      "صفحة إعلان كاملة بالمواصفات والسعر",
      "رفع صور العربية والورق",
      "تواصل مباشر على واتساب من غير تسجيل دخول",
    ],
    isPlaceholderPricing: true,
  },
  {
    id: "managed-sell",
    routeType: "managed",
    nameAr: "بيعلي كار تبيعها لك (إدارة كاملة)",
    summaryAr: "إحنا بنستلمها، نفحصها، نصوّرها، ننشرها على صفحاتنا، نرد على المشترين، ونقفل البيعة.",
    whoSellsAr: "فريق بيعلي كار",
    priceLabel: PLACEHOLDER.tbd,
    listingCountLabel: PLACEHOLDER.tbd,
    photosIncludedLabel: PLACEHOLDER.tbd,
    daysLabel: PLACEHOLDER.tbd,
    featuredSlotsLabel: PLACEHOLDER.tbd,
    commissionLabel: PLACEHOLDER.tbd,
    featuresAr: [
      "تسعير مرجعي وفحص وتصوير",
      "نشر على الموقع وقنوات بيعلي كار",
      "لوحة متابعة بالحالة ومين ماسك العربية والخطوة الجاية",
      "تفاوض وإغلاق البيعة مقابل عمولة",
    ],
    isPlaceholderPricing: true,
  },
  {
    id: "dealer-pack",
    routeType: "dealer",
    nameAr: "باقة التجار",
    summaryAr: "للتجار اللي بيشتروا ويعيدوا البيع، برفع جملة ولوحة متابعة طلبات وعمولات.",
    whoSellsAr: "التاجر وفريقه",
    priceLabel: PLACEHOLDER.tbd,
    listingCountLabel: PLACEHOLDER.tbd,
    photosIncludedLabel: PLACEHOLDER.tbd,
    daysLabel: PLACEHOLDER.tbd,
    featuredSlotsLabel: PLACEHOLDER.tbd,
    commissionLabel: PLACEHOLDER.tbd,
    featuresAr: [
      "رفع عربيات جملة بملف CSV أو نموذج متكرر",
      "صندوق طلبات وعروض",
      "دفتر هامش وعمولة وأدوار للفريق",
    ],
    isPlaceholderPricing: true,
  },
  {
    id: "showroom-pack",
    routeType: "showroom",
    nameAr: "اشتراك المعارض",
    summaryAr: "صفحة معرض عامة بفروعك ومواعيدك ومخزونك، وعلامة التوثيق بعد المراجعة.",
    whoSellsAr: "المعرض وفريقه",
    priceLabel: PLACEHOLDER.tbd,
    listingCountLabel: PLACEHOLDER.tbd,
    photosIncludedLabel: PLACEHOLDER.tbd,
    daysLabel: PLACEHOLDER.tbd,
    featuredSlotsLabel: PLACEHOLDER.tbd,
    commissionLabel: PLACEHOLDER.tbd,
    featuresAr: [
      "صفحة معرض مستقلة برابط مخصص",
      "فروع بخرائط ومواعيد عمل وفريق مبيعات",
      "علامة موثّق تُكتسب بالتحقق الفعلي فقط",
    ],
    isPlaceholderPricing: true,
  },
];

export function getPlanById(id: string): Plan | undefined {
  return SUBSCRIPTION_PLANS.find((p) => p.id === id);
}
