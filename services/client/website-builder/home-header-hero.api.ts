import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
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

const parseHomeHeaderHeroResponse = (raw: unknown): HeroHeader => {
  const payload = raw && typeof raw === "object" ? (raw as HomeHeaderHeroResponse) : {};
  const data = payload?.data && typeof payload.data === "object"
    ? (payload.data as HomeHeaderHeroResponse).data ?? payload.data
    : payload;

  return HeroHeaderSchema.parse(data);
};

export const getHomeHeaderHero = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_HOME_HEADER);
  return parseHomeHeaderHeroResponse(response.data);
};

export const updateHomeHeaderHero = async (
  payload: UpdateHomeHeaderHeroPayload,
) => {
  const formData = new FormData();

  if (payload.title !== undefined) {
    formData.append("title", payload.title);
  }

  if (payload.sub_title !== undefined) {
    formData.append("sub_title", payload.sub_title);
  }

  await appendCompressedImage(formData, "logo", payload.logo);
  await appendCompressedImage(formData, "background_image", payload.background_image);

  const response = await apiClient.patch(
    API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_HEADER,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return parseHomeHeaderHeroResponse(response.data);
};
