"use client";

import React, { useEffect, useState } from "react";
import { Calendar, ImageOff, Mail, Package, Tag, User, X } from "lucide-react";
import { Button } from "@/shared/components/ui";
import type { Product } from "../types/product.types";
import {
  formatProductDate,
  formatProductPrice,
  getCreatorEmail,
  getCreatorName,
  getStockBadgeInfo,
} from "../utils/product.utils";

export interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full product specifications, image gallery, and seller metadata.
 */
export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setActiveImageIdx(0);
    setFailedImages({});
  }, [product?._id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const images = product.images ?? [];
  const activeImage = images[activeImageIdx];
  const canShowActiveImage = Boolean(activeImage) && !failedImages[activeImageIdx];
  const stockInfo = getStockBadgeInfo(product.stock);
  const sellerName = getCreatorName(product.createdBy);
  const sellerEmail = getCreatorEmail(product.createdBy);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Tag className="h-3 w-3" aria-hidden="true" />
              <span>{product.category}</span>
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

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {canShowActiveImage ? (
                <img
                  src={activeImage}
                  alt={product.name}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [activeImageIdx]: true,
                    }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-slate-100 via-slate-50 to-indigo-50/70 text-slate-400">
                  <ImageOff className="h-8 w-8 opacity-70" aria-hidden="true" />
                  <span className="text-xs font-medium">
                    No preview available
                  </span>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((imgUrl, index) => (
                  <button
                    key={`${imgUrl}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIdx(index)}
                    aria-label={`View image ${index + 1}`}
                    className={[
                      "h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                      index === activeImageIdx
                        ? "border-indigo-600 ring-2 ring-indigo-500/20"
                        : "border-slate-200 opacity-75 hover:opacity-100",
                    ].join(" ")}
                  >
                    {failedImages[index] ? (
                      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
                        <ImageOff className="h-4 w-4" aria-hidden="true" />
                      </div>
                    ) : (
                      <img
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [index]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-5 md:col-span-7">
            <div className="space-y-4">
              <div>
                <h2
                  id="product-detail-title"
                  className="text-2xl font-bold tracking-tight text-slate-900"
                >
                  {product.name}
                </h2>
                <p className="mt-2 text-2xl font-bold text-indigo-600">
                  {formatProductPrice(product.price)}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Description
                </h3>
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Available stock</span>
                  </span>
                  <span className="font-semibold text-slate-900">
                    {product.stock} {product.stock === 1 ? "unit" : "units"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Listed by</span>
                  </span>
                  <span className="font-semibold text-slate-900">
                    {sellerName}
                  </span>
                </div>

                {sellerEmail && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Seller email</span>
                    </span>
                    <span className="font-medium text-slate-700">
                      {sellerEmail}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Created</span>
                  </span>
                  <span className="font-medium text-slate-700">
                    {formatProductDate(product.createdAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Product ID</span>
                  <span className="font-mono text-[11px] text-slate-600">
                    {product._id}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <Button variant="primary" size="md" onClick={onClose}>
                Close preview
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
