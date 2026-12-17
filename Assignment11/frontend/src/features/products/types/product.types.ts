export interface ProductCreator {
  _id: string;
  name: string;
  email: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  createdBy: ProductCreator | string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ProductsData {
  products: Product[];
  pagination: PaginationMeta;
}

export interface ProductsApiResponse {
  message: string;
  data: ProductsData;
}

export interface ProductsErrorResponse {
  message?: string;
  error?: string;
  errors?: Array<{
    msg: string;
    path?: string;
    param?: string;
  }>;
}

export interface ProductsInitialState {
  products: Product[];
  pagination: PaginationMeta;
  initialError: string | null;
  renderedAt: string;
}

export type ProductSortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export type ProductViewMode = "grid" | "list";
