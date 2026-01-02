import { getAuthToken, removeAuthToken, setAuthToken } from "utils/authToken";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import type { User } from "./types";

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
}

const initialState: AuthState = {
  isAuthenticated: Boolean(getAuthToken()),
  token: getAuthToken(),
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<{ token: string }>) {
      const { token } = action.payload;

      state.isAuthenticated = true;
      state.token = token;

      setAuthToken(token);
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    clearAuthState(state) {
      removeAuthToken();
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
    },
  },
});

export const { setToken, clearAuthState } = authSlice.actions;
export default authSlice.reducer;
