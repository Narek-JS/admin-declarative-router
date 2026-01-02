import { type PaginatedResponse, type Response } from "types/sharedTypes";
import type {
  UpdateProviderStatusResponse,
  UpdateProviderStatusRequest,
  CreateProviderResponse,
  UpdateProviderResponse,
  CreateProviderRequest,
  UpdateProviderRequest,
  ProviderByIdResponse,
  ProviderByIdRequest,
  ProvidersResponse,
  ProvidersRequest,
} from "./types";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    providers: build.query<
      PaginatedResponse<Array<ProvidersResponse>>,
      ProvidersRequest
    >({
      query: (params) => ({
        url: `/providers`,
        method: "GET",
        params,
      }),
      providesTags: ["Providers"],
    }),
    providerById: build.query<
      Response<ProviderByIdResponse>,
      ProviderByIdRequest
    >({
      query: ({ id }) => ({
        url: `/providers/${id}`,
        method: "GET",
      }),
    }),
    createProvider: build.mutation<
      Response<CreateProviderResponse>,
      CreateProviderRequest
    >({
      query: (body) => ({
        url: `/providers`,
        method: "POST",
        body: {
          ...body,
        },
      }),
      invalidatesTags: ["Providers"],
    }),
    updateProvider: build.mutation<
      Response<UpdateProviderResponse>,
      UpdateProviderRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/providers/${id}`,
        method: "put",
        body,
      }),
      invalidatesTags: ["Providers"],
    }),
    updateProviderStatus: build.mutation<
      UpdateProviderStatusResponse,
      UpdateProviderStatusRequest
    >({
      query: ({ id, status }) => ({
        url: `/providers/status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Providers"],
    }),
    deleteProvider: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/providers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Providers"],
    }),
  }),
});

export const {
  useProvidersQuery,
  useProviderByIdQuery,
  useLazyProviderByIdQuery,
  useDeleteProviderMutation,
  useCreateProviderMutation,
  useUpdateProviderMutation,
  useUpdateProviderStatusMutation,
} = extendedApi;
