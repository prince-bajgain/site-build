import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { User } from "@/types/auth/user.types";
import { loginApi } from "@/services/auth/login.api";
import { googleLoginApi } from "@/services/auth/google-login.api";
import { refreshAccessToken } from "@/services/auth/refresh-token.api";

import { UserRole } from "@/types/auth/roles";
import type { AuthState } from "@/types/auth/auth-state.types";
import type { LoginFormValues } from "@/schema/auth/login.schema";
import type { RefreshTokenSchemaType } from "@/schema/auth/refresh-token.schema";

/* ---------------- helpers ---------------- */

const getErrorPayload = (error: unknown) => {
  const typedError = error as {
    response?: { data?: unknown };
    message?: unknown;
  };

  return (
    typedError?.response?.data ?? typedError?.message ?? "Unexpected error"
  );
};

const getErrorMessage = (payload: unknown, fallback: string) => {
  if (typeof payload === "string") return payload;

  if (payload && typeof payload === "object") {
    const typed = payload as { error?: unknown; message?: unknown };
    if (typeof typed.error === "string") return typed.error;
    if (typeof typed.message === "string") return typed.message;
  }

  return fallback;
};

const shouldPersistBackendDomain = (userType?: string | null) =>
  String(userType ?? "").toLowerCase() !== UserRole.ADMIN;

const resolveBackendDomain = (
  backendDomain?: string | null,
  userBackendDomain?: string | null,
) => backendDomain ?? userBackendDomain ?? null;

/* ---------------- extended state ---------------- */

type AuthStateUnified = AuthState & {
  isLoading: boolean;
  isAuth: boolean;
  email: string;
  isLoggedIn: boolean;
};

/* ---------------- initial state ---------------- */

const initialState: AuthStateUnified = {
  user: null,
  accessToken: "",
  refreshToken: "",
  backendDomain: null,
  loading: false,
  error: null,
  isLoading: false,
  isAuth: false,
  email: "",
  isLoggedIn: false,
};

/* ---------------- async thunks ---------------- */

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload: LoginFormValues, { rejectWithValue }) => {
    try {
      return await loginApi(payload);
    } catch (err: unknown) {
      const message = getErrorPayload(err) ?? "Login failed";
      return rejectWithValue(
        typeof message === "string" ? { message } : message,
      );
    }
  },
);

export const loginWithGoogle = createAsyncThunk(
  "auth/loginWithGoogle",
  async (token: string, { rejectWithValue }) => {
    try {
      return await googleLoginApi(token);
    } catch (err: unknown) {
      const message = getErrorPayload(err) ?? "Google login failed";
      return rejectWithValue(
        typeof message === "string" ? { message } : message,
      );
    }
  },
);

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (payload: RefreshTokenSchemaType, { rejectWithValue }) => {
    try {
      return await refreshAccessToken(payload);
    } catch (err: unknown) {
      return rejectWithValue(getErrorPayload(err) || "Token refresh failed");
    }
  },
);

/* ---------------- slice ---------------- */

const authenticationSlice = createSlice({
  name: "authentication",
  initialState,

  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },

    logout: () => ({ ...initialState }),

    setLoginData: (
      state,
      action: PayloadAction<{
        access: string;
        refresh: string;
        user: User;
        backendDomain?: string | null;
      }>,
    ) => {
      state.accessToken = action.payload.access;
      state.refreshToken = action.payload.refresh;
      state.user = action.payload.user;
      state.backendDomain = resolveBackendDomain(
        action.payload.backendDomain,
        action.payload.user.backend_domain,
      );

      state.isLoggedIn = true;
      state.email = action.payload.user.email;
      state.isAuth = true;
    },

    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.isAuth = true;
    },

    setRefreshToken: (state, action: PayloadAction<string>) => {
      state.refreshToken = action.payload;
    },

    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setBackendDomain: (state, action: PayloadAction<string | null>) => {
      state.backendDomain = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      /* ---------------- login ---------------- */
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        const backendDomain = resolveBackendDomain(
          action.payload.backend_domain,
          action.payload.user_data?.backend_domain,
        );

        state.user = action.payload.user_data
          ? {
              ...action.payload.user_data,
              backend_domain: backendDomain,
            }
          : action.payload.user_data;
        state.accessToken = action.payload.access_token;
        state.refreshToken = action.payload.refresh_token;

        state.isLoggedIn = true;
        state.email = action.payload.user_data?.email ?? "";
        state.backendDomain = backendDomain;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = getErrorMessage(action.payload, "Login failed");
      })

      /* ---------------- google login ---------------- */
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.loading = false;

        const backendDomain = resolveBackendDomain(
          action.payload.backend_domain,
          action.payload.user_data?.backend_domain,
        );

        state.user = action.payload.user_data
          ? {
              ...action.payload.user_data,
              backend_domain: backendDomain,
            }
          : action.payload.user_data;
        state.accessToken = action.payload.access_token;
        state.refreshToken = action.payload.refresh_token;

        state.isLoggedIn = true;
        state.email = action.payload.user_data?.email ?? "";
        state.backendDomain = backendDomain;
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error = getErrorMessage(action.payload, "Google login failed");
      })

      /* ---------------- refresh token ---------------- */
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
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.loading = false;

        state.user = null;
        state.accessToken = "";
        state.refreshToken = "";

        state.error = getErrorMessage(action.payload, "Token refresh failed");
      });
  },
});

export const {
  logout,
  setUser,
  setIsLoading,
  setLoginData,
  setAccessToken,
  setRefreshToken,
  setBackendDomain,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
