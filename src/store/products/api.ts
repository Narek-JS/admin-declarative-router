import type {
  CreateProductResponse,
  CreateProductRequest,
  ProductsResponse,
  ProductsRequest,
  ProductByIdResponse,
  ProductByIdRequest,
  UpdateProductResponse,
  UpdateProductRequest,
} from "./types";
import type { PaginatedResponse, Response } from "types/sharedTypes";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    products: build.query<
      PaginatedResponse<Array<ProductsResponse>>,
      ProductsRequest
    >({
      query: (params) => ({
        url: `/products`,
        method: "GET",
        params,
      }),
      providesTags: ["Products"],
    }),
    productById: build.query<Response<ProductByIdResponse>, ProductByIdRequest>(
      {
        query: ({ id }) => ({
          url: `/products/${id}`,
          method: "GET",
        }),
      }
    ),
    createProduct: build.mutation<
      Response<CreateProductResponse>,
      CreateProductRequest
    >({
      query: (body) => ({
        url: `/products`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Products"],
    }),
    updateProduct: build.mutation<
      Response<UpdateProductResponse>,
      UpdateProductRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/products/${id}`,
        method: "put",
        body,
      }),
      invalidatesTags: ["Products"],
    }),
    deleteProduct: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),
  }),
});

export const {
  useProductsQuery,
  useLazyProductByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useCreateProductMutation,
} = extendedApi;
