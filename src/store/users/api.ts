import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAllUsers: build.query({
      query: (params) => {
        return {
          url: `/users`,
          method: "GET",
          params,
        };
      },
      providesTags: ["Users"],
    }),
  }),
});

export const { useGetAllUsersQuery } = extendedApi;
