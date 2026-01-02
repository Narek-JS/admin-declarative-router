/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { CATEGORIES_STATUS } from "constants/categories";
import type { TranslatedFields } from "types/sharedTypes";

type CategoryStatus =
  (typeof CATEGORIES_STATUS)[keyof typeof CATEGORIES_STATUS];

export interface Category {
  id: number;
  name: string;
  description: string;
  status: CategoryStatus;
  createdAt: string;
  shortDescription: string;
}

export type CategoriesResponse = Category;
export interface CategoriesRequest {
  name?: string;
  page?: number;
  limit?: number;
}

export type CreateCategoryResponse = void;
export interface CreateCategoryRequest extends Omit<Category, "createdAt"> {}

export type UpdateCategoryResponse = void;
export interface UpdateCategoryRequest extends Omit<Category, "createdAt"> {
  id: number;
}

export interface CategoryByIdResponse extends Omit<Category, "name"> {
  name: TranslatedFields<string>;
}
export interface CategoryByIdRequest {
  id: number;
}
