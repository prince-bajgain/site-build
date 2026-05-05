import type { AboutUs } from "@/schema/public/about";
import { AboutUsSchema } from "@/schema/public/about";
import API_ENDPOINTS from "@/services/api.config";

export const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

export const getAboutUsUrl = (domain?: string) => {
  if (!domain) {
    return API_ENDPOINTS.TEMPLATES.ABOUT_US;
  }

  return new URL(API_ENDPOINTS.TEMPLATES.ABOUT_US, normalizeOrigin(domain)).toString();
};

export const normalizeAboutUsResponse = (raw: unknown): AboutUs => {
  const payload = raw && typeof raw === "object" ? (raw as any) : {};
  const data = payload?.data ?? payload;

  return AboutUsSchema.parse(data?.data ?? data);
};
