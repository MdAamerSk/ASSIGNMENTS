import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationMeta } from "../types/product.types";

export interface ProductsPaginationProps {
  pagination: PaginationMeta;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  return Array.from({ length: 5 }, (_, i) => start + i);
}

/**
 * Pagination controls driven by backend pagination metadata.
 */
export function ProductsPagination({
  pagination,
  isLoading,
  onPageChange,
}: ProductsPaginationProps) {
  const { currentPage, totalPages, totalProducts, limit, hasPrevPage, hasNextPage } =
    pagination;

  if (totalProducts === 0 || totalPages <= 1) {
    return null;
  }

  const startItem = (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalProducts);
  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      aria-label="Products pagination"
      className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-3.5 shadow-sm sm:flex-row"
    >
      <p className="text-xs text-slate-500 sm:text-sm">
        Showing{" "}
        <span className="font-semibold text-slate-900">
          {startItem}&ndash;{endItem}
        </span>{" "}
        of <span className="font-semibold text-slate-900">{totalProducts}</span>{" "}
        products
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage || isLoading}
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {pages.map((pageNumber) => {
            const isActive = pageNumber === currentPage;
            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => onPageChange(pageNumber)}
                disabled={isLoading}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed",
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                ].join(" ")}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <span className="px-2 text-xs font-medium text-slate-500 sm:hidden">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage || isLoading}
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
