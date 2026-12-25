import { COMMON, LISTING_STATUS_LABELS, SELLER_LABELS } from "./strings";
import type { CarListingStatus, FuelType, Gearbox, SellerType } from "@/types";

export function formatEgp(amount: number): string {
  return new Intl.NumberFormat("en-EG").format(amount);
}

export function formatKm(km: number): string {
  return new Intl.NumberFormat("en-EG").format(km);
}

export function formatGearbox(gearbox: Gearbox): string {
  return gearbox === "automatic" ? COMMON.automatic : COMMON.manual;
}

export function formatFuel(fuel: FuelType): string {
  switch (fuel) {
    case "petrol":
      return COMMON.petrol;
    case "diesel":
      return COMMON.diesel;
    case "hybrid":
      return COMMON.hybrid;
    case "electric":
      return COMMON.electric;
  }
}

export function formatSellerType(type: SellerType, short = false): string {
  switch (type) {
    case "be3ly":
      return short ? SELLER_LABELS.be3lyShort : SELLER_LABELS.be3ly;
    case "showroom":
      return SELLER_LABELS.showroom;
    case "dealer":
      return SELLER_LABELS.dealer;
    case "owner":
      return SELLER_LABELS.owner;
  }
}

export function formatListingStatus(status: CarListingStatus): string {
  return LISTING_STATUS_LABELS[status];
}

export function buildWhatsappUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("20") ? digits : digits.startsWith("0") ? `20${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

export function formatDateAr(iso: string): string {
  const months = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${months[d.getMonth()]}`;
}
