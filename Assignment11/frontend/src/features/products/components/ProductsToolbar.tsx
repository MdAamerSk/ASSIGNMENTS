"use client";

import React from "react";
import {
  LayoutGrid,
  List,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Card } from "@/shared/components/ui";
import type {
  ProductSortOption,
  ProductViewMode,
} from "../types/product.types";

export interface ProductsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: ProductSortOption;
  onSortChange: (sort: ProductSortOption) => void;
  limit: number;
  onLimitChange: (limit: number) => void;
  viewMode: ProductViewMode;
  onViewModeChange: (mode: ProductViewMode) => void;
  isLoading: boolean;
  onRefresh: () => void;
}

const LIMIT_OPTIONS = [6, 12, 24, 48];

/**
 * Search, category filtering, sorting, view-mode, and page-size toolbar.
 */
export function ProductsToolbar({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  limit,
  onLimitChange,
  viewMode,
  onViewModeChange,
  isLoading,
  onRefresh,
}: ProductsToolbarProps) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products by name, description, category, or seller..."
              aria-label="Search products"
              className="block w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              <label
                htmlFor="products-sort"
                className="text-xs font-medium text-slate-500"
              >
                Sort
              </label>
              <select
                id="products-sort"
                value={sortBy}
                onChange={(e) =>
                  onSortChange(e.target.value as ProductSortOption)
                }
                className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest first</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5">
              <label
                htmlFor="products-limit"
                className="text-xs font-medium text-slate-500"
              >
                Per page
              </label>
              <select
                id="products-limit"
                value={limit}
                onChange={(e) => onLimitChange(Number(e.target.value))}
                disabled={isLoading}
                className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer disabled:opacity-50"
              >
                {LIMIT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div
              role="group"
              aria-label="View layout"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50/70 p-1"
            >
              <button
                type="button"
                onClick={() => onViewModeChange("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                className={[
                  "rounded-lg p-1.5 transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-800",
                ].join(" ")}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange("list")}
                aria-pressed={viewMode === "list"}
                aria-label="List view"
                className={[
                  "rounded-lg p-1.5 transition-colors cursor-pointer",
                  viewMode === "list"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-500 hover:text-slate-800",
                ].join(" ")}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              aria-label="Refresh products"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={[
                  "h-3.5 w-3.5",
                  isLoading ? "animate-spin text-indigo-600" : "",
                ].join(" ")}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Categories:
            </span>
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className={[
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                selectedCategory === "all"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900",
              ].join(" ")}
            >
              All
            </button>
            {categories.map((category) => {
              const isSelected =
                selectedCategory.toLowerCase() === category.toLowerCase();
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={[
                    "rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                    isSelected
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900",
                  ].join(" ")}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
}
