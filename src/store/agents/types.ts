/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { AGENTS_STATUS } from "constants/agents";

type AgentStatus = (typeof AGENTS_STATUS)[keyof typeof AGENTS_STATUS];

interface Agent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  isVerified: boolean;
  settings: any;
  avatar: string;
  status: AgentStatus;
}

export interface AgentsResponse extends Agent {}
export interface AgentsRequest {
  name?: string;
  page?: number;
  limit?: number;
}

export interface AgentByIdResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  isVerified: boolean;
  phoneNumber: string;
  cv: string;
  photo: string;
  country: string;
  linkedinUrl: string;
  avatar: string;
  status: AgentStatus;
}
export interface AgentByIdRequest {
  id: number;
}
