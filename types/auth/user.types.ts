export interface OrganizationTemplate {
  id: number;
  name: string;
  unique_identifier: string;
  slug: string;
  version: string;
  demo_url: string;
  image: string | null;
  is_active: boolean;
}

export interface Organization {
  id?: number;
  name?: string;
  schema_name?: string;
  expire_date?: string | null;
  frontend_domain?: string | null;
  amount?: number;
  planning?: string | null;
  is_active?: boolean;
  has_complete_info?: boolean;
  logo?: string | null;
  template?: OrganizationTemplate | null;
}

export interface User {
  avatar: any;
  id: number;
  username: string;
  full_name: string;
  profile_pic: string | null;
  email: string;
  user_type: string;
  backend_domain?: string | null;
  organization?: Organization | null;

  is_active: boolean;
  is_staff: boolean;
}

