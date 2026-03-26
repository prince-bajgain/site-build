import { User } from "./user.types";

export interface AuthState {
  user: User | null;
  accessToken: string;
  refreshToken: string;
  loading: boolean;
  error: any;
}