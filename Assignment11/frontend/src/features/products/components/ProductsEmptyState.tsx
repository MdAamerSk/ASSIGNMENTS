import React from "react";
import { PackageOpen, RotateCcw, SearchX } from "lucide-react";
import { Button, Card } from "@/shared/components/ui";

export interface ProductsEmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onRefresh: () => void;
}

/**
 * Empty state displayed when the catalog is empty or active filters match zero items.
 */
export function ProductsEmptyState({
  hasActiveFilters,
  onClearFilters,
  onRefresh,
}: ProductsEmptyStateProps) {
  return (
    <Card className="p-8 sm:p-12">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
          {hasActiveFilters ? (
            <SearchX className="h-7 w-7" aria-hidden="true" />
          ) : (
            <PackageOpen className="h-7 w-7" aria-hidden="true" />
          )}
        </div>

        <h3 className="text-lg font-bold tracking-tight text-slate-900">
          {hasActiveFilters
            ? "No matching products found"
            : "No products available yet"}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          {hasActiveFilters
            ? "No products on this page match your current search or category filter. Try adjusting or clearing your filters."
            : "Products added through the API will appear here automatically once created."}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters ? (
            <Button variant="primary" size="md" onClick={onClearFilters}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear filters</span>
            </Button>
          ) : (
            <Button variant="secondary" size="md" onClick={onRefresh}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Check again</span>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
