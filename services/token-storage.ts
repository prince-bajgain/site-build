import { store } from "@/store/store";
import {
  setAccessToken,
  setRefreshToken,
  setUser,
  setBackendDomain,
} from "@/store/features/authentication-slice";
import { User } from "@/types/auth/user.types";

export const getAccessToken = (): string | null => {
  return store.getState().authentication.accessToken;
};

export const setAccessTokenRedux = (token: string): void => {
  store.dispatch(setAccessToken(token));
};

export const getRefreshToken = (): string | null => {
  return store.getState().authentication.refreshToken;
};

export const setRefreshTokenRedux = (token: string): void => {
  store.dispatch(setRefreshToken(token));
};

export const getStoredUser = <T>(): T | null => {
  return store.getState().authentication.user as T | null;
};

export const setStoredUser = (user: User): void => {
  store.dispatch(setUser(user));
};

export const getBackendDomain = (): string | null => {
  return store.getState().authentication.backendDomain;
};

export const setBackendDomainRedux = (domain: string | null): void => {
  store.dispatch(setBackendDomain(domain));
};
