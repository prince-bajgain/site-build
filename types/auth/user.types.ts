export interface User {
  avatar: any;
  id: number;
  username: string;
  first_name: string;
  profile_pic: string | null;
  last_name: string | null;
  email: string;
  user_type: string;

  is_active: boolean;
  is_staff: boolean;
}
