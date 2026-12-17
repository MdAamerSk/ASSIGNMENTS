import type { Product, ProductCreator } from "../types/product.types";

const PRICE_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function formatProductPrice(price: number): string {
  return PRICE_FORMATTER.format(Number.isFinite(price) ? price : 0);
}

export function formatProductDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return DATE_FORMATTER.format(date);
}

export function getCreatorName(createdBy: Product["createdBy"]): string {
  if (!createdBy) return "Unknown seller";
  if (typeof createdBy === "string") return "Verified seller";
  return (createdBy as ProductCreator).name || "Verified seller";
}

export function getCreatorEmail(
  createdBy: Product["createdBy"]
): string | null {
  if (!createdBy || typeof createdBy === "string") return null;
  return (createdBy as ProductCreator).email || null;
}

export interface StockBadgeInfo {
  label: string;
  toneClass: string;
  dotClass: string;
}

export function getStockBadgeInfo(stock: number): StockBadgeInfo {
  if (stock <= 0) {
    return {
      label: "Out of stock",
      toneClass: "border-rose-200 bg-rose-50 text-rose-700",
      dotClass: "bg-rose-500",
    };
  }
  if (stock <= 5) {
    return {
      label: `Low stock (${stock})`,
      toneClass: "border-amber-200 bg-amber-50 text-amber-700",
      dotClass: "bg-amber-500",
    };
  }
  return {
    label: `In stock (${stock})`,
    toneClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dotClass: "bg-emerald-500",
  };
}
