/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { PROVIDER_STATUS, PROVIDER_TYPE } from "constants/provider";

type ProviderStatus = (typeof PROVIDER_STATUS)[keyof typeof PROVIDER_STATUS];
type ProviderType = (typeof PROVIDER_TYPE)[keyof typeof PROVIDER_TYPE];

export interface Provider {
  id: number;
  name: string;
  link: string;
  email: string;
  shortDescription: string;
  additionalInfo: string;
  image: string;
  certificates: string;
  createdAt: string;
  status: ProviderStatus;
  type: ProviderType;
  blocked: boolean;
}

export type ProvidersResponse = Provider;
export type ProvidersRequest = {
  name?: string;
  page?: number;
  limit?: number;
};

export type CreateProviderResponse = void;
export interface CreateProviderRequest extends Omit<Provider, "type"> {}

export type UpdateProviderResponse = void;
export interface UpdateProviderRequest {
  status: ProviderStatus;
  type: ProviderType;
  blocked: boolean;
  email: string;
  name: string;
  id: number;
}

export type UpdateProviderStatusResponse = void;
export interface UpdateProviderStatusRequest {
  id: number;
  status: ProviderStatus;
}

export interface ProviderByIdResponse extends Provider {}
export interface ProviderByIdRequest {
  id: number;
}
