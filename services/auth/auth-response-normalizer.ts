import type { User } from "@/types/auth/user.types";

export interface NormalizedAuthResponse {
  access_token: string;
  refresh_token: string;
  user_data: User;
  backend_domain: string | null;
  message: string;
  status: string;
}

const toUser = (rawUser: any): User => {
  const fullName =
    typeof rawUser?.full_name === "string" ? rawUser.full_name.trim() : "";
  const [firstFromFullName] = fullName ? fullName.split(" ") : [];

  return {
    id: Number(rawUser?.id ?? 0),
    username: String(rawUser?.username ?? ""),
    full_name: String(
      rawUser?.full_name ?? firstFromFullName ?? rawUser?.username ?? "",
    ),
    email: String(rawUser?.email ?? ""),
    user_type: String(rawUser?.user_type ?? rawUser?.role ?? ""),
    profile_pic: rawUser?.profile_pic ?? rawUser?.avatar ?? null,
    avatar: rawUser?.avatar ?? rawUser?.profile_pic ?? null,
    is_active: Boolean(rawUser?.is_active),
    is_staff: Boolean(rawUser?.is_staff),
  };
};

export const normalizeAuthResponse = (raw: any): NormalizedAuthResponse => {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid login response format");
  }

  const payload = raw?.data ?? raw;
  const accessToken = payload?.access_token ?? payload?.access;
  const refreshToken = payload?.refresh_token ?? payload?.refresh;
  const rawUser = payload?.user_data ?? payload?.user;
  const backendDomain = payload?.domain?.domain ?? payload?.domain ?? null;
  const client = payload?.client ?? null;

  if (!accessToken || !rawUser) {
    throw new Error(
      raw?.message || "Unexpected response format from auth endpoint",
    );
  }

  const parsedUser = toUser(rawUser);
  
  if (client) {
    parsedUser.organization = {
      id: Number(client.id ?? 0),
      name: client.name,
      schema_name: client.schema_name,
      expire_date: client.expire_date,
      frontend_domain: client.frontend_domain,
      amount: client.amount,
      planning: client.planning,
      is_active: Boolean(client.is_active),
      has_complete_info: Boolean(client.has_complete_info),
      logo: client.logo ?? null,
      template: client.template
        ? {
            id: Number(client.template.id ?? 0),
            name: String(client.template.name ?? ""),
            unique_identifier: String(client.template.unique_identifier ?? ""),
            slug: String(client.template.slug ?? ""),
            version: String(client.template.version ?? ""),
            demo_url: String(client.template.demo_url ?? ""),
            image: client.template.image ?? null,
            is_active: Boolean(client.template.is_active),
          }
        : null,
    };
  }

  return {
    access_token: String(accessToken),
    refresh_token: String(refreshToken ?? ""),
    user_data: parsedUser,
    backend_domain: backendDomain ? String(backendDomain) : null,
    message: String(raw?.message ?? "Success"),
    status: String(raw?.status ?? "success"),
  };
};
