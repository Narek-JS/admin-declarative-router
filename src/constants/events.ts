export enum EVENTS_STATUS {
  PENDING = "1",
  ACTIVE = "2",
  INACTIVE = "3",
}

export enum EVENT_TYPE {
  PROVIDER = "1",
  CLIENT = "2",
  PARTNER = "3",
}

export const TYPES_OPTIONS = {
  [EVENT_TYPE.PROVIDER]: { label: "provider" },
  [EVENT_TYPE.PARTNER]: { label: "partner" },
  [EVENT_TYPE.CLIENT]: { label: "client" },
};

export const STATUS_OPTIONS = {
  [EVENTS_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [EVENTS_STATUS.PENDING]: {
    label: "pending",
    color: "orange",
  },
  [EVENTS_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
