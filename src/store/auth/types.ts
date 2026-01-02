export interface User {
  firstName: string;
  createdAt: string;
  lastName: string;
  email: string;
  id: string;
  role: any;
}

export interface LoginRequest {
  password: string;
  email: string;
}

export interface LoginResponse {
  refreshToken: string;
  accessToken: string;
}
