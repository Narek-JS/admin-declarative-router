/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { EVENT_TYPE, EVENTS_STATUS } from "constants/events";

type EventStatus = (typeof EVENTS_STATUS)[keyof typeof EVENTS_STATUS];
type EventTypes = (typeof EVENT_TYPE)[keyof typeof EVENT_TYPE];

interface Event {
  shortDescription: string;
  organizerName: string;
  status: EventStatus;
  startDate: string;
  type: EventTypes;
  endDate: string;
  address: string;
  title: string;
  image: string;
  id: number;
}

export interface EventsResponse extends Event {}
export interface EventsRequest {
  name?: string;
  page?: number;
  limit?: number;
}

export type CreateEventResponse = void;
export interface CreateEventRequest extends Omit<Event, "id"> {}

export type UpdateEventResponse = void;
export interface UpdateEventRequest extends Event {}

export interface EventByIdResponse extends Event {}
export interface EventByIdRequest {
  id: number;
}
