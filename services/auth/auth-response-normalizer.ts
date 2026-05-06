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
  const fullName = typeof rawUser?.full_name === "string" ? rawUser.full_name.trim() : "";
  const [firstFromFullName, ...restNameParts] = fullName ? fullName.split(" ") : [];

  return {
    id: Number(rawUser?.id ?? 0),
    username: String(rawUser?.username ?? ""),
    first_name: String(rawUser?.first_name ?? firstFromFullName ?? rawUser?.username ?? ""),
    last_name: String(rawUser?.last_name ?? restNameParts.join(" ") ?? ""),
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
  const backendDomain =
    payload?.domain?.domain ??
    payload?.domain ??
    null;

  if (!accessToken || !rawUser) {
    throw new Error(raw?.message || "Unexpected response format from auth endpoint");
  }

  return {
    access_token: String(accessToken),
    refresh_token: String(refreshToken ?? ""),
    user_data: toUser(rawUser),
    backend_domain: backendDomain ? String(backendDomain) : null,
    message: String(raw?.message ?? "Success"),
    status: String(raw?.status ?? "success"),
  };
};
