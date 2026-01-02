const AUTH_TOKEN_KEY = "auth-token";

export const setAuthToken = (token: string) => {
  sessionStorage.setItem(AUTH_TOKEN_KEY, token);
};

export const getAuthToken = () => {
  if (typeof window !== "object") return null;

  let token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (token === null) {
    token = sessionStorage.getItem(AUTH_TOKEN_KEY);
  }

  return token;
};

export const removeAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
};
