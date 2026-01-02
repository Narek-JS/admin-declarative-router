import type {
  AgentByIdRequest,
  AgentByIdResponse,
  AgentsRequest,
  AgentsResponse,
} from "./types";
import type { PaginatedResponse, Response } from "types/sharedTypes";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    agents: build.query<
      PaginatedResponse<Array<AgentsResponse>>,
      AgentsRequest
    >({
      query: (params) => {
        return {
          url: `/users`,
          method: "GET",
          params,
        };
      },
      providesTags: ["Agents"],
    }),
    agentById: build.query<Response<AgentByIdResponse>, AgentByIdRequest>({
      query: ({ id }) => ({
        url: `/users/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useAgentsQuery, useAgentByIdQuery } = extendedApi;
