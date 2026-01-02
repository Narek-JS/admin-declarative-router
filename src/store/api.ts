import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "utils/authToken";
import { BASE_URL } from "constants/urls";

const tagTypes = [
  "RolePermissionsById",
  "Categories",
  "Providers",
  "Products",
  "RoleById",
  "Lessons",
  "Events",
  "Agents",
];

const api = createApi({
  tagTypes,
  reducerPath: "api",
  endpoints: () => ({}),
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: async (headers) => {
      const token = getAuthToken();

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
});

export { api };
