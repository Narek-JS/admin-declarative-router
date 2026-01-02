export enum AGENTS_STATUS {
  PENDING = "1",
  ACTIVE = "2",
  INACTIVE = "3",
}

export const STATUS_OPTIONS = {
  [AGENTS_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [AGENTS_STATUS.PENDING]: {
    label: "pending",
    color: "orange",
  },
  [AGENTS_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
