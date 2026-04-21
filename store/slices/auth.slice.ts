import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { googleLoginApi } from "@/services/auth/google-login.api";
import { loginApi } from "@/services/auth/login.api";
import { refreshAccessToken } from "@/services/auth/refresh-token.api";
import {
  setAccessToken,
  setRefreshToken,
  clearTokens,
  getAccessToken,
  getRefreshToken,
} from "@/services/token-storage";
import type { LoginFormValues } from "@/schema/auth/login.schema";
import type { RefreshTokenSchemaType } from "@/schema/auth/refresh-token.schema";
import type { AuthState } from "@/types/auth/auth-state.types";

const initialState: AuthState = {
  user: null,
  accessToken: getAccessToken() || "",
  refreshToken: getRefreshToken() || "",
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload: LoginFormValues, { rejectWithValue }) => {
    try {
      return await loginApi(payload);
    } catch (err: any) {
      const messageFromServer = err?.response?.data ?? err?.message ?? "Login failed";
      return rejectWithValue(typeof messageFromServer === "string" ? { message: messageFromServer } : messageFromServer);
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  "auth/loginWithGoogle",
  async (token: string, { rejectWithValue }) => {
    try {
      const normalized = await googleLoginApi(token);
      return normalized;
    } catch (err: any) {
      const messageFromServer = err?.response?.data ?? err?.message ?? "Google login failed";
      return rejectWithValue(typeof messageFromServer === "string" ? { message: messageFromServer } : messageFromServer);
    }
  }
);

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (payload: RefreshTokenSchemaType, { rejectWithValue }) => {
    try {
      const res = await refreshAccessToken(payload);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Token refresh failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = "";
      state.refreshToken = "";
      state.loading = false;
      state.error = null;
      clearTokens();
    },
  },
  extraReducers: (builder) => {

    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user_data;
        state.accessToken = action.payload.access_token;
        state.refreshToken = action.payload.refresh_token;
        // Persist tokens to localStorage
        setAccessToken(action.payload.access_token);
        setRefreshToken(action.payload.refresh_token);
      })
      .addCase(loginUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : action.payload?.error || action.payload?.message || "Login failed";
      });

    builder
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user_data;
        state.accessToken = action.payload.access_token;
        state.refreshToken = action.payload.refresh_token;
        // Persist tokens to localStorage
        setAccessToken(action.payload.access_token);
        setRefreshToken(action.payload.refresh_token);
      })
      .addCase(loginWithGoogle.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || "Google login failed";
      });

    builder
      .addCase(refreshToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.loading = false;
        state.accessToken = action.payload.access;
        if (action.payload.refresh) {
          state.refreshToken = action.payload.refresh;
        }
        // Persist updated tokens to localStorage
        setAccessToken(action.payload.access);
        if (action.payload.refresh) {
          setRefreshToken(action.payload.refresh);
        }
      })
      .addCase(refreshToken.rejected, (state, action: any) => {
        state.loading = false;
        state.user = null;
        state.accessToken = "";
        state.refreshToken = "";
        state.error = action.payload?.message || "Token refresh failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
