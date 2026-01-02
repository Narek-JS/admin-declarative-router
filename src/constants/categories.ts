export enum CATEGORIES_STATUS {
  PENDING = "1",
  ACTIVE = "2",
  INACTIVE = "3",
}

export const STATUS_OPTIONS = {
  [CATEGORIES_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [CATEGORIES_STATUS.PENDING]: {
    label: "pending",
    color: "orange",
  },
  [CATEGORIES_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
