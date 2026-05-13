import { User } from "./user.types";

export interface AuthState {
  user: User | null;
  accessToken: string;
  refreshToken: string;
  backendDomain: string | null;
  loading: boolean;
  error: any;
}
