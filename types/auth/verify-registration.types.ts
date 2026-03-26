export interface VerifyRegistrationResponse {
  status: string;
  message: string;
  error?: string;
  data?: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    address: string | null;
    email: string;
    profile_pic: string | null;
    google_id: string | null;
    avatar: string | null;
    phone: string | null;
    user_type: string;
    is_active: boolean;
    is_staff: boolean;
    is_google_user: boolean;
    is_verified: boolean;
    created_at: string;
  };
}
