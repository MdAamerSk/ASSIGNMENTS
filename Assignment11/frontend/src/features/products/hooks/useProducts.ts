"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  fetchProducts,
  ProductServiceError,
} from "../services/product.service";
import type {
  PaginationMeta,
  Product,
  ProductSortOption,
  ProductsInitialState,
  ProductViewMode,
} from "../types/product.types";
import { getCreatorName } from "../utils/product.utils";

function sortProducts(
  items: Product[],
  sortBy: ProductSortOption
): Product[] {
  const copy = [...items];

  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
    default:
      return copy.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }
}

/**
 * Manages product listing state, server pagination, client filtering/sorting, and detail modal selection.
 */
export function useProducts(initialState: ProductsInitialState) {
  const [products, setProducts] = useState<Product[]>(initialState.products);
  const [pagination, setPagination] = useState<PaginationMeta>(
    initialState.pagination
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialState.initialError);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<ProductSortOption>("newest");
  const [viewMode, setViewMode] = useState<ProductViewMode>("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const latestRequestId = useRef(0);

  const loadPage = useCallback(
    async (nextPage: number, nextLimit = pagination.limit) => {
      const requestId = ++latestRequestId.current;
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchProducts({
          page: nextPage,
          limit: nextLimit,
        });

        if (requestId !== latestRequestId.current) return;

        setProducts(data.products);
        setPagination(data.pagination);
        setSelectedCategory((prev) => {
          if (prev === "all") return prev;
          const hasCategory = data.products.some(
            (p) => p.category.toLowerCase() === prev.toLowerCase()
          );
          return hasCategory ? prev : "all";
        });
      } catch (err) {
        if (requestId !== latestRequestId.current) return;

        if (err instanceof ProductServiceError) {
          setError(err.message);
        } else {
          setError(
            "Unable to load products. Make sure the backend server is running."
          );
        }
      } finally {
        if (requestId === latestRequestId.current) {
          setIsLoading(false);
        }
      }
    },
    [pagination.limit]
  );

  const goToPage = useCallback(
    (page: number) => {
      if (page < 1) return;
      if (pagination.totalPages > 0 && page > pagination.totalPages) return;
      void loadPage(page, pagination.limit);
    },
    [loadPage, pagination.limit, pagination.totalPages]
  );

  const changeLimit = useCallback(
    (nextLimit: number) => {
      void loadPage(1, nextLimit);
    },
    [loadPage]
  );

  const refresh = useCallback(() => {
    void loadPage(pagination.currentPage, pagination.limit);
  }, [loadPage, pagination.currentPage, pagination.limit]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const product of products) {
      const trimmed = product.category?.trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (!map.has(key)) {
        map.set(key, trimmed);
      }
    }
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        product.name,
        product.description,
        product.category,
        getCreatorName(product.createdBy),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return sortProducts(filtered, sortBy);
  }, [products, searchQuery, selectedCategory, sortBy]);

  const inStockCount = useMemo(
    () => products.filter((product) => product.stock > 0).length,
    [products]
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== "all";

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("newest");
  }, []);

  return {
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
  };
}
