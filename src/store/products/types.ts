/* eslint-disable @typescript-eslint/no-empty-object-type */
import type {
  PRODUCT_CURRENCIES,
  PRODUCT_COUNTRIES,
  PRODUCT_LANGUAGES,
  PRODUCT_STATUS,
} from "constants/product";
import type { Category } from "store/categories/types";
import type { Provider } from "store/providers/types";

type Currencies = (typeof PRODUCT_CURRENCIES)[keyof typeof PRODUCT_CURRENCIES];
type Countries = (typeof PRODUCT_COUNTRIES)[keyof typeof PRODUCT_COUNTRIES];
type Languages = (typeof PRODUCT_LANGUAGES)[keyof typeof PRODUCT_LANGUAGES];
type Status = (typeof PRODUCT_STATUS)[keyof typeof PRODUCT_STATUS];

interface Product {
  id: number;
  name: string;
  description: string;
  shortDescription: string;
  qtp: any;
  providerId: number;
  categoryId: number;
  createdAt: string;
  countries: Countries;
  languages: Languages;
  currencies: Currencies;
  category: Category;
  provider: Provider;
  status: Status;
  image: string;
  icon: string;
}

export type ProductsResponse = Product;
export type ProductsRequest = {
  name?: string;
  page?: number;
  limit?: number;
};

export type CreateProductResponse = void;
export interface CreateProductRequest extends Product {}

export interface ProductByIdResponse extends Product {}
export interface ProductByIdRequest {
  id: number;
}

export type UpdateProductResponse = void;
export interface UpdateProductRequest extends Product {
  id: number;
}

// UpdateProductResponse
// UpdateProductRequest
