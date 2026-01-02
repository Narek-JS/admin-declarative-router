export enum PROVIDER_STATUS {
  INACTIVE = "1",
  ACTIVE = "2",
}

export enum PROVIDER_TYPE {
  PROVIDER = "1",
  CLIENT = "2",
  PARTNER = "3",
}

export const STATUS_OPTIONS = {
  [PROVIDER_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [PROVIDER_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
