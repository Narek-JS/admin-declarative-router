import type { CountriesRequest, CountriesResponse } from "./types";
import type { PaginatedResponse } from "types/sharedTypes";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCountries: build.query<
      PaginatedResponse<Array<CountriesResponse>>,
      CountriesRequest
    >({
      query: () => ({
        url: "/countries",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetCountriesQuery } = extendedApi;

export default extendedApi;
