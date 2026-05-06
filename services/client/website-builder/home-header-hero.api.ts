import apiClient from "@/services/axios-api-client";
import type { HeroHeader } from "@/schema/public/hero_header";
import { HeroHeaderSchema } from "@/schema/public/hero_header";

type HomeHeaderHeroResponse = {
  data?: unknown;
};

export type UpdateHomeHeaderHeroPayload = {
  title?: string;
  sub_title?: string;
  logo?: File | null;
  background_image?: File | null;
};

const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

const getHomeHeaderHeroUrl = (domain?: string) => {
  const endpoint = "/api/v1/home-page/header-and-hero";

  if (!domain) {
    return {
      getUrl: `${endpoint}/get/`,
      updateUrl: `${endpoint}/update/`,
    };
  }

  const baseOrigin = normalizeOrigin(domain);

  return {
    getUrl: new URL(`${endpoint}/get/`, `${baseOrigin}/`).toString(),
    updateUrl: new URL(`${endpoint}/update/`, `${baseOrigin}/`).toString(),
  };
};

const parseHomeHeaderHeroResponse = (raw: unknown): HeroHeader => {
  const payload = raw && typeof raw === "object" ? (raw as HomeHeaderHeroResponse) : {};
  const data = payload?.data && typeof payload.data === "object"
    ? (payload.data as HomeHeaderHeroResponse).data ?? payload.data
    : payload;

  return HeroHeaderSchema.parse(data);
};

export const getHomeHeaderHero = async (domain?: string) => {
  const { getUrl } = getHomeHeaderHeroUrl(domain);
  const response = await apiClient.get(getUrl);
  return parseHomeHeaderHeroResponse(response.data);
};

export const updateHomeHeaderHero = async (
  payload: UpdateHomeHeaderHeroPayload,
  domain?: string,
) => {
  const { updateUrl } = getHomeHeaderHeroUrl(domain);
  const formData = new FormData();

  if (payload.title !== undefined) {
    formData.append("title", payload.title);
  }

  if (payload.sub_title !== undefined) {
    formData.append("sub_title", payload.sub_title);
  }

  if (payload.logo) {
    formData.append("logo", payload.logo);
  }

  if (payload.background_image) {
    formData.append("background_image", payload.background_image);
  }

  const response = await apiClient.patch(updateUrl, formData);
  return parseHomeHeaderHeroResponse(response.data);
};
