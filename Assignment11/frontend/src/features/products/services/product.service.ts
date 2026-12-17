import type {
  PaginationMeta,
  ProductsApiResponse,
  ProductsData,
  ProductsErrorResponse,
} from "../types/product.types";

export const DEFAULT_PRODUCTS_LIMIT = 12;

export const EMPTY_PAGINATION: PaginationMeta = {
  totalProducts: 0,
  totalPages: 0,
  currentPage: 1,
  limit: DEFAULT_PRODUCTS_LIMIT,
  hasNextPage: false,
  hasPrevPage: false,
};

export interface FetchProductsParams {
  page?: number;
  limit?: number;
}

export class ProductServiceError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ProductServiceError";
    this.status = status;
  }
}

function buildProductsQuery(params: FetchProductsParams): string {
  const query = new URLSearchParams();
  if (params.page !== undefined) {
    query.set("page", String(params.page));
  }
  if (params.limit !== undefined) {
    query.set("limit", String(params.limit));
  }
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

async function parseProductsResponse(
  response: Response
): Promise<ProductsData> {
  const body = (await response.json().catch(() => ({}))) as
    | ProductsApiResponse
    | ProductsErrorResponse;

  if (!response.ok) {
    const errBody = body as ProductsErrorResponse;
    throw new ProductServiceError(
      errBody.message || "Unable to fetch products right now.",
      response.status
    );
  }

  const successBody = body as ProductsApiResponse;
  return {
    products: Array.isArray(successBody.data?.products)
      ? successBody.data.products
      : [],
    pagination: successBody.data?.pagination ?? EMPTY_PAGINATION,
  };
}

/**
 * Fetches paginated products from the Next.js BFF route handler (client-side).
 */
export async function fetchProducts(
  params: FetchProductsParams = {}
): Promise<ProductsData> {
  const query = buildProductsQuery(params);
  const response = await fetch(`/api/products${query}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  return parseProductsResponse(response);
}

/**
 * Fetches paginated products directly from the Express backend (server-side SSR).
 */
export async function fetchProductsServer(
  params: FetchProductsParams = {}
): Promise<ProductsData> {
  const backendUrl = process.env.BACKEND_URL ?? "http://localhost:3000";
  const query = buildProductsQuery(params);
  const response = await fetch(`${backendUrl}/api/products${query}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  return parseProductsResponse(response);
}
