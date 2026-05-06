import { User } from "../user.types";

export interface LoginResponse {
  status: string;
  message: string;
  refresh_token: string;
  access_token: string;
  user_data: User;
  backend_domain: string | null;
}
