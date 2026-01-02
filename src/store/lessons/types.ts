/* eslint-disable @typescript-eslint/no-empty-object-type */

interface Lesson {
  id: number;
  name: string;
  image: string;
  video: string;
  providerId: number;
  description: string;
}

export interface LessonsResponse extends Lesson {}
export interface LessonsRequest {
  name?: string;
  page?: number;
  limit?: number;
}

export type CreateLessonResponse = void;
export interface CreateLessonRequest extends Omit<Lesson, "id"> {}

export type UpdateLessonResponse = void;
export interface UpdateLessonRequest extends Lesson {}

export interface LessonByIdResponse extends Lesson {}
export interface LessonByIdRequest {
  id: number;
}
