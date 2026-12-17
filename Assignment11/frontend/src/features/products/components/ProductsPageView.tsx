"use client";

import React from "react";
import { Layers, Package, RotateCcw, Sparkles } from "lucide-react";
import { Alert, Button } from "@/shared/components/ui";
import { useProducts } from "../hooks/useProducts";
import type { ProductsInitialState } from "../types/product.types";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { ProductsEmptyState } from "./ProductsEmptyState";
import { ProductsHeader } from "./ProductsHeader";
import { ProductsPagination } from "./ProductsPagination";
import { ProductsSkeleton } from "./ProductsSkeleton";
import { ProductsToolbar } from "./ProductsToolbar";

export interface ProductsPageViewProps {
  initialState: ProductsInitialState;
}

/**
 * Full-page feature view for browsing, filtering, paginating, and inspecting all products.
 */
export function ProductsPageView({ initialState }: ProductsPageViewProps) {
  const {
    products,
    filteredProducts,
    pagination,
    categories,
    inStockCount,
    isLoading,
    error,
    searchQuery,
    selectedCategory,
    sortBy,
    viewMode,
    selectedProduct,
    hasActiveFilters,
    setSearchQuery,
    setSelectedCategory,
    setSortBy,
    setViewMode,
    setSelectedProduct,
    clearFilters,
    goToPage,
    changeLimit,
    refresh,
  } = useProducts(initialState);

  return (
    <div className="relative min-h-screen bg-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.08),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_45%)]"
      />

      <ProductsHeader />

      <main className="relative mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-7 text-white shadow-xl shadow-slate-300/40 sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200 ring-1 ring-white/15">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Product Catalog</span>
              </span>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Explore all products
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                Browse the complete catalog with live inventory status, category
                filtering, sorting, and instant product previews.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/10 backdrop-blur-xs">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <Package className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                  <span>Total</span>
                </div>
                <p className="mt-1 text-xl font-bold tracking-tight">
                  {pagination.totalProducts}
                </p>
              </div>

              <div className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/10 backdrop-blur-xs">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <Layers className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  <span>Categories</span>
                </div>
                <p className="mt-1 text-xl font-bold tracking-tight">
                  {categories.length}
                </p>
              </div>

              <div className="rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/10 backdrop-blur-xs">
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>In stock</span>
                </div>
                <p className="mt-1 text-xl font-bold tracking-tight">
                  {inStockCount}
                </p>
              </div>
            </div>
          </div>
        </section>

        <ProductsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          limit={pagination.limit}
          onLimitChange={changeLimit}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isLoading={isLoading}
          onRefresh={refresh}
        />

        {error && (
          <Alert variant="error" title="Could not load products">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span>{error}</span>
              <Button
                variant="secondary"
                size="md"
                onClick={refresh}
                isLoading={isLoading}
                className="self-start sm:self-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </Button>
            </div>
          </Alert>
        )}

        {!error && !isLoading && products.length > 0 && (
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filteredProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {products.length}
              </span>{" "}
              products on page {pagination.currentPage}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        )}

        {isLoading ? (
          <ProductsSkeleton
            count={Math.min(pagination.limit, 6)}
            viewMode={viewMode}
          />
        ) : filteredProducts.length === 0 ? (
          <ProductsEmptyState
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
            onRefresh={refresh}
          />
        ) : viewMode === "list" ? (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                viewMode="list"
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                viewMode="grid"
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        )}

        <ProductsPagination
          pagination={pagination}
          isLoading={isLoading}
          onPageChange={goToPage}
        />
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
