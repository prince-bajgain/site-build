import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
import { IMAGE_BASE_URL } from "@/services/api.endpoint";
import { getBackendDomain } from "@/services/token-storage";

export type CommonBannerImageField =
  | "our_story_page"
  | "rooms_page"
  | "facilities_page"
  | "contact_page"
  | "gallery_page"
  | "resturant_and_menu_page"
  | "booking_page"
  | "privacy_and_policy_page"
  | "terms_and_conditions_page"
  ;

export type CommonBannerImages = {
  id: number;
  created_at: string;
  updated_at: string;
  our_story_page: string | null;
  rooms_page: string | null;
  facilities_page: string | null;
  contact_page: string | null;
  gallery_page: string | null;
  resturant_and_menu_page: string | null;
  booking_page: string | null;
  privacy_and_policy_page: string | null;
  terms_and_conditions_page: string | null;
};

type CommonBannerImagesResponse = {
  status?: string;
  message?: string;
  data?: unknown;
};

const parseCommonBannerImagesResponse = (raw: unknown): CommonBannerImages => {
  const payload = raw && typeof raw === "object" ? (raw as CommonBannerImagesResponse) : {};
  const data = payload?.data && typeof payload.data === "object"
    ? payload.data
    : payload;

  return data as CommonBannerImages;
};

const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

export const resolveBannerImageUrl = (value: string | null | undefined) => {
  if (!value) return null;

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  const imageBaseUrl = IMAGE_BASE_URL || getBackendDomain();
  if (!imageBaseUrl) return value;

  const origin = normalizeOrigin(imageBaseUrl);
  const path = value.startsWith("/") ? value : `/${value}`;
  return new URL(path, `${origin}/`).toString();
};

export const getCommonBannerImages = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_COMMON_BANNER_IMAGES);
  return parseCommonBannerImagesResponse(response.data);
};

export const updateCommonBannerImage = async (
  fieldName: CommonBannerImageField,
  image: File,
) => {
  const formData = new FormData();
  await appendCompressedImage(formData, fieldName, image);

  const response = await apiClient.patch(
    API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_COMMON_BANNER_IMAGES,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return parseCommonBannerImagesResponse(response.data);
};
