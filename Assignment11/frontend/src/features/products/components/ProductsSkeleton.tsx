import React from "react";
import type { ProductViewMode } from "../types/product.types";

export interface ProductsSkeletonProps {
  count?: number;
  viewMode: ProductViewMode;
}

/**
 * Loading skeleton placeholders matching product grid and list layouts.
 */
export function ProductsSkeleton({
  count = 6,
  viewMode,
}: ProductsSkeletonProps) {
  const items = Array.from({ length: count }, (_, idx) => idx);

  if (viewMode === "list") {
    return (
      <div className="space-y-4" aria-label="Loading products">
        {items.map((item) => (
          <div
            key={item}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:flex-row sm:items-center animate-pulse"
          >
            <div className="h-36 w-full shrink-0 rounded-xl bg-slate-200/80 sm:h-28 sm:w-36" />
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-5 w-20 rounded-full bg-slate-200/80" />
                <div className="h-5 w-24 rounded-full bg-slate-200/80" />
              </div>
              <div className="h-5 w-2/5 rounded-lg bg-slate-200/80" />
              <div className="h-4 w-4/5 rounded-lg bg-slate-200/80" />
            </div>
            <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
              <div className="h-6 w-20 rounded-lg bg-slate-200/80" />
              <div className="h-9 w-28 rounded-xl bg-slate-200/80" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading products"
    >
      {items.map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm animate-pulse"
        >
          <div className="aspect-16/10 w-full bg-slate-200/80" />
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 rounded-full bg-slate-200/80" />
              <div className="h-5 w-24 rounded-full bg-slate-200/80" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-slate-200/80" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-200/80" />
              <div className="h-3.5 w-5/6 rounded bg-slate-200/80" />
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="h-6 w-20 rounded-lg bg-slate-200/80" />
              <div className="h-9 w-28 rounded-xl bg-slate-200/80" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
