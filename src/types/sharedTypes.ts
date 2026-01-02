export interface TranslatedFields<T = string> {
  en: T;
  hy: T;
}

export interface Response<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: {
    total: number;
    results: T;
  };
}
