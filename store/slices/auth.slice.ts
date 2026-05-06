import type { User } from "@/types/auth/user.types";
import { loginApi } from "@/services/auth/login.api";
import type { AuthState } from "@/types/auth/auth-state.types";
import type { LoginFormValues } from "@/schema/auth/login.schema";
import { googleLoginApi } from "@/services/auth/google-login.api";
import { refreshAccessToken } from "@/services/auth/refresh-token.api";
import type { RefreshTokenSchemaType } from "@/schema/auth/refresh-token.schema";
import { UserRole } from "@/types/auth/roles";
import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  setBackendDomain,
  setAccessToken,
  setRefreshToken,
  setStoredUser,
} from "@/services/token-storage";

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
    const typedPayload = payload as { error?: unknown; message?: unknown };
    if (typeof typedPayload.error === "string") return typedPayload.error;
    if (typeof typedPayload.message === "string") return typedPayload.message;
  }

  return fallback;
};

const shouldPersistBackendDomain = (userType?: string | null) => {
  return String(userType ?? "").toLowerCase() !== UserRole.ADMIN;
};

const initialState: AuthState = {
  user: getStoredUser<User>() || null,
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
    } catch (err: unknown) {
      const messageFromServer = getErrorPayload(err) ?? "Login failed";
      return rejectWithValue(
        typeof messageFromServer === "string"
          ? { message: messageFromServer }
          : messageFromServer,
      );
    }
  },
);

export const loginWithGoogle = createAsyncThunk(
  "auth/loginWithGoogle",
  async (token: string, { rejectWithValue }) => {
    try {
      const normalized = await googleLoginApi(token);
      return normalized;
    } catch (err: unknown) {
      const messageFromServer = getErrorPayload(err) ?? "Google login failed";
      return rejectWithValue(
        typeof messageFromServer === "string"
          ? { message: messageFromServer }
          : messageFromServer,
      );
    }
  },
);

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (payload: RefreshTokenSchemaType, { rejectWithValue }) => {
    try {
      const res = await refreshAccessToken(payload);
      return res;
    } catch (err: unknown) {
      return rejectWithValue(getErrorPayload(err) || "Token refresh failed");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      setStoredUser(action.payload);
    },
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
        setAccessToken(action.payload.access_token);
        setRefreshToken(action.payload.refresh_token);
        setStoredUser(action.payload.user_data);
        if (
          action.payload.backend_domain &&
          shouldPersistBackendDomain(action.payload.user_data?.user_type)
        ) {
          setBackendDomain(action.payload.backend_domain);
        } else {
          setBackendDomain(null);
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = getErrorMessage(action.payload, "Login failed");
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
        setAccessToken(action.payload.access_token);
        setRefreshToken(action.payload.refresh_token);
        setStoredUser(action.payload.user_data);
        if (
          action.payload.backend_domain &&
          shouldPersistBackendDomain(action.payload.user_data?.user_type)
        ) {
          setBackendDomain(action.payload.backend_domain);
        } else {
          setBackendDomain(null);
        }
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error = getErrorMessage(action.payload, "Google login failed");
      });

    builder
      .addCase(refreshToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.loading = false;
        state.accessToken = action.payload.access;
        setAccessToken(action.payload.access);
        if (action.payload.refresh) {
          state.refreshToken = action.payload.refresh;
          setRefreshToken(action.payload.refresh);
        }
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.accessToken = "";
        state.refreshToken = "";
        state.error = getErrorMessage(action.payload, "Token refresh failed");
        clearTokens();
      });
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
