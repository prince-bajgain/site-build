export interface ChangePasswordResponse {
  status: string;
  message: string;
  data: {
    user_data: Record<string, any>;
  } | null;
}
