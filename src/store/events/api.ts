import type { PaginatedResponse, Response } from "types/sharedTypes";
import type {
  CreateEventResponse,
  UpdateEventResponse,
  CreateEventRequest,
  UpdateEventRequest,
  EventByIdResponse,
  EventByIdRequest,
  EventsResponse,
  EventsRequest,
} from "./types";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    events: build.query<
      PaginatedResponse<Array<EventsResponse>>,
      EventsRequest
    >({
      query: (params) => ({
        url: `/events`,
        method: "GET",
        params,
      }),
      providesTags: ["Events"],
    }),
    createEvent: build.mutation<
      Response<CreateEventResponse>,
      CreateEventRequest
    >({
      query: (body) => ({
        url: `/events/create`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Events"],
    }),
    updateEvent: build.mutation<
      Response<UpdateEventResponse>,
      UpdateEventRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/events/${id}`,
        method: "put",
        body,
      }),
      invalidatesTags: ["Events"],
    }),
    eventById: build.query<Response<EventByIdResponse>, EventByIdRequest>({
      query: ({ id }) => ({
        url: `/events/${id}`,
        method: "GET",
      }),
    }),
    deleteEvent: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/events/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Events"],
    }),
  }),
});

export const {
  useEventsQuery,
  useLazyEventByIdQuery,
  useDeleteEventMutation,
  useCreateEventMutation,
  useUpdateEventMutation,
} = extendedApi;
