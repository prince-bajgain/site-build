export type ApiStaffUser = {
  id: number;
  last_login: string | null;
  is_active: boolean;
  date_joined: string;
  created_at: string;
  updated_at: string;
  username: string;
  full_name: string;
  phone: string;
  address: string;
  email: string;
  user_type: string;
  client: number | null;
};

export type ApiStaff = {
  id: number;
  user: ApiStaffUser;
  created_at: string;
  updated_at: string;
  role: string;
};

export type CreateStaffPayload = {
  email: string;
  password?: string;
  full_name: string;
  role: string;
};

export type StaffListResponse = {
  count: number;
  total_pages: number;
  current_page: number;
  next_page: string | null;
  previous_page: string | null;
  data: ApiStaff[];
};
