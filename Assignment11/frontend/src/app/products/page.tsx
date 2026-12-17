import type { Metadata } from "next";
import { ProductsPageView } from "@/features/products/components";
import {
  DEFAULT_PRODUCTS_LIMIT,
  EMPTY_PAGINATION,
  fetchProductsServer,
  ProductServiceError,
} from "@/features/products/services/product.service";
import type { ProductsInitialState } from "@/features/products/types/product.types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse all available products, filter by category, and inspect inventory details.",
};

/**
 * Server-Side Rendered (SSR) Products Catalog Page.
 * Loads the first page of products on the server and hydrates the interactive catalog view.
 */
export default async function ProductsPage() {
  let initialState: ProductsInitialState = {
    products: [],
    pagination: EMPTY_PAGINATION,
    initialError: null,
    renderedAt: new Date().toISOString(),
  };

  try {
    const data = await fetchProductsServer({
      page: 1,
      limit: DEFAULT_PRODUCTS_LIMIT,
    });
    initialState = {
      products: data.products,
      pagination: data.pagination,
      initialError: null,
      renderedAt: new Date().toISOString(),
    };
  } catch (error) {
    initialState = {
      ...initialState,
      initialError:
        error instanceof ProductServiceError
          ? error.message
          : "Product service is unavailable. Make sure the backend server is running on port 3000.",
    };
  }

  return <ProductsPageView initialState={initialState} />;
}
