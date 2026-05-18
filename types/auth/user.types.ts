export interface User {
  avatar: any;
  id: number;
  username: string;
  full_name: string;
  profile_pic: string | null;
  email: string;
  user_type: string;
  backend_domain?: string | null;

  is_active: boolean;
  is_staff: boolean;
}
