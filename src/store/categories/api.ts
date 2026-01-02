import type {
  CreateCategoryResponse,
  UpdateCategoryResponse,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  CategoriesResponse,
  CategoriesRequest,
  CategoryByIdResponse,
  CategoryByIdRequest,
} from "./types";
import type { PaginatedResponse, Response } from "types/sharedTypes";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    categories: build.query<
      PaginatedResponse<Array<CategoriesResponse>>,
      CategoriesRequest
    >({
      query: (params) => ({
        url: `/categories`,
        method: "GET",
        params,
      }),
      providesTags: ["Categories"],
    }),
    createCategory: build.mutation<
      Response<CreateCategoryResponse>,
      CreateCategoryRequest
    >({
      query: (body) => ({
        url: `/categories/create`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Categories"],
    }),
    updateCategory: build.mutation<
      Response<UpdateCategoryResponse>,
      UpdateCategoryRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/categories/${id}`,
        method: "put",
        body,
      }),
      invalidatesTags: ["Categories"],
    }),
    categoryById: build.query<
      Response<CategoryByIdResponse>,
      CategoryByIdRequest
    >({
      query: ({ id }) => ({
        url: `/categories/${id}`,
        method: "GET",
      }),
    }),
    deleteCategory: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Categories"],
    }),
  }),
});

export const {
  useCategoriesQuery,
  useLazyCategoryByIdQuery,
  useDeleteCategoryMutation,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} = extendedApi;
