import type {
  CreateLessonRequest,
  CreateLessonResponse,
  LessonByIdRequest,
  LessonByIdResponse,
  LessonsRequest,
  LessonsResponse,
  UpdateLessonRequest,
  UpdateLessonResponse,
} from "./types";
import type { PaginatedResponse, Response } from "types/sharedTypes";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    lessons: build.query<
      PaginatedResponse<Array<LessonsResponse>>,
      LessonsRequest
    >({
      query: (params) => ({
        url: `/lessons`,
        method: "GET",
        params,
      }),
      providesTags: ["Lessons"],
    }),
    createLesson: build.mutation<
      Response<CreateLessonResponse>,
      CreateLessonRequest
    >({
      query: (body) => ({
        url: `/lessons`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Lessons"],
    }),
    updateLesson: build.mutation<
      Response<UpdateLessonResponse>,
      UpdateLessonRequest
    >({
      query: ({ id, ...body }) => ({
        url: `/lessons/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Lessons"],
    }),
    lessonById: build.query<Response<LessonByIdResponse>, LessonByIdRequest>({
      query: ({ id }) => ({
        url: `/lessons/${id}`,
        method: "GET",
      }),
    }),
    deleteLesson: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/lessons/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Lessons"],
    }),
  }),
});

export const {
  useLessonsQuery,
  useLazyLessonByIdQuery,
  useDeleteLessonMutation,
  useCreateLessonMutation,
  useUpdateLessonMutation,
} = extendedApi;
