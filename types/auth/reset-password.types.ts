export interface ResetPasswordResponse {
  status: string;
  message: string;
  data: {
    user_data: Record<string, any>;
  } | null;
}
