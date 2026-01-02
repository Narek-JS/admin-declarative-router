export enum LESSONS_STATUS {
  INACTIVE = "1",
  ACTIVE = "2",
}

export const STATUS_OPTIONS = {
  [LESSONS_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [LESSONS_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
