"use client";

import React, { useState } from "react";
import { ArrowUpRight, ImageOff, Tag, User } from "lucide-react";
import { Button } from "@/shared/components/ui";
import type { Product, ProductViewMode } from "../types/product.types";
import {
  formatProductDate,
  formatProductPrice,
  getCreatorName,
  getStockBadgeInfo,
} from "../utils/product.utils";

export interface ProductCardProps {
  product: Product;
  viewMode: ProductViewMode;
  onSelect: (product: Product) => void;
}

/**
 * Product item card supporting both responsive grid and horizontal list layouts.
 */
export function ProductCard({ product, viewMode, onSelect }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const primaryImage = product.images?.[0];
  const hasValidImage = Boolean(primaryImage) && !imageFailed;
  const stockInfo = getStockBadgeInfo(product.stock);
  const formattedPrice = formatProductPrice(product.price);
  const sellerName = getCreatorName(product.createdBy);
  const createdLabel = formatProductDate(product.createdAt);

  const imageFrame = (
    <div
      className={[
        "relative overflow-hidden bg-slate-100",
        viewMode === "list"
          ? "aspect-16/10 w-full shrink-0 rounded-xl sm:aspect-auto sm:h-32 sm:w-44"
          : "aspect-16/10 w-full",
      ].join(" ")}
    >
      {hasValidImage ? (
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-linear-to-br from-slate-100 via-slate-50 to-indigo-50/70 text-slate-400">
          <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
          <span className="text-[11px] font-medium">No image</span>
        </div>
      )}

      {product.images.length > 1 && (
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          +{product.images.length - 1} photos
        </span>
      )}
    </div>
  );

  const badges = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
        <Tag className="h-3 w-3" aria-hidden="true" />
        <span className="max-w-36 truncate">{product.category}</span>
      </span>

      <span
        className={[
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
          stockInfo.toneClass,
        ].join(" ")}
      >
        <span
          className={["h-1.5 w-1.5 rounded-full", stockInfo.dotClass].join(" ")}
          aria-hidden="true"
        />
        <span>{stockInfo.label}</span>
      </span>
    </div>
  );

  if (viewMode === "list") {
    return (
      <article className="group flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/70 sm:flex-row sm:items-center">
        {imageFrame}

        <div className="min-w-0 flex-1 space-y-2">
          {badges}

          <div>
            <h3 className="truncate text-lg font-bold tracking-tight text-slate-900 group-hover:text-indigo-700 transition-colors">
              {product.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{sellerName}</span>
            </span>
            <span>Added {createdLabel}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:border-l sm:pl-5 sm:pt-0">
          <div className="text-left sm:text-right">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Price
            </p>
            <p className="text-xl font-bold tracking-tight text-slate-900">
              {formattedPrice}
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={() => onSelect(product)}
          >
            <span>View details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60">
      {imageFrame}

      <div className="flex flex-1 flex-col p-5">
        {badges}

        <div className="mt-3 flex-1 space-y-1.5">
          <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-slate-900 group-hover:text-indigo-700 transition-colors">
            {product.name}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
            <User className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{sellerName}</span>
          </span>
          <span className="shrink-0">{createdLabel}</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Price
            </p>
            <p className="text-xl font-bold tracking-tight text-slate-900">
              {formattedPrice}
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={() => onSelect(product)}
          >
            <span>Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
