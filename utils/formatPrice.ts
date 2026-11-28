import { CURRENCY, LOCALE } from "./constants";

export function formatPrice(price: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 2,
  }).format(price);
}