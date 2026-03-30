import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { googleLoginApi } from "@/services/auth/google-login.api";
import { refreshAccessToken } from "@/services/auth/refresh-token.api";
import type { LoginSchemaType } from "@/schema/auth/login.schema";
import type { RefreshTokenSchemaType } from "@/schema/auth/refresh-token.schema";
import type { AuthState } from "@/types/auth/auth-state.types";

const initialState: AuthState = {
  user: null,
  accessToken: "",
  refreshToken: "",
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload: LoginSchemaType) => {
    // Temporary local login response until new backend API is integrated.
    return {
      access_token: "temporary-access-token",
      refresh_token: "temporary-refresh-token",
      user_data: {
        id: 1,
        username: payload.email,
        first_name: "User",
        last_name: null,
        email: payload.email,
        user_type: "user",
        profile_pic: null,
        avatar: null,
        is_active: true,
        is_staff: false,
      },
      message: "Login successful",
      status: "success",
    };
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
