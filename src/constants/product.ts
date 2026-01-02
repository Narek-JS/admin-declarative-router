export enum PRODUCT_COUNTRIES {
  ARMENIA = "1",
  RUSSIA = "2",
  USA = "3",
}

export enum PRODUCT_LANGUAGES {
  ARMENIAN = "1",
  RUSSIAN = "2",
  ENGLISH = "3",
  UKRAINIAN = "4",
  UK = "5",
  GERMAN = "6",
  FRENCH = "7",
  SPANISH = "8",
}

export enum PRODUCT_CURRENCIES {
  AMD = "1",
  USD = "2",
  EUR = "3",
  RUB = "4",
  UAH = "5",
  GBP = "6",
}

export enum PRODUCT_STATUS {
  ACTIVE = 1,
  INACTIVE = 2,
}

export const STATUS_OPTIONS = {
  [PRODUCT_STATUS.ACTIVE]: {
    label: "active",
    color: "green",
  },
  [PRODUCT_STATUS.INACTIVE]: {
    label: "inactive",
    color: "red",
  },
} as const;
