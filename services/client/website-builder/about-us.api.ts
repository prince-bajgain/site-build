import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
import type { AboutUs } from "@/schema/public/about";
import { AboutUsSchema } from "@/schema/public/about";

type AboutUsResponse = {
  data?: unknown;
};

export type UpdateAboutUsPayload = {
  title1?: string;
  title2?: string;
  section_img?: File | null;
  banner_img?: File | null;
  banner_title?: string;
  team_member_counts?: string | undefined | null;
  year_of_establishment?: string | undefined | null;
  happy_guests_count?: string | undefined | null;
  awards_count?: string | undefined | null;
};

const parseAboutUsResponse = (raw: unknown): AboutUs => {
  const payload = raw && typeof raw === "object" ? (raw as AboutUsResponse) : {};
  const data = payload?.data && typeof payload.data === "object"
    ? (payload.data as AboutUsResponse).data ?? payload.data
    : payload;

  return AboutUsSchema.parse(data);
};

export const getAboutUs = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_ABOUT_US);
  return parseAboutUsResponse(response.data);
};

export const updateAboutUs = async (
  payload: UpdateAboutUsPayload,
) => {
  const formData = new FormData();

  if (payload.title1 !== undefined) {
    formData.append("title1", payload.title1);
  }

  if (payload.title2 !== undefined) {
    formData.append("title2", payload.title2);
  }

  if (payload.banner_title !== undefined) {
    formData.append("banner_title", payload.banner_title);
  }

  if (payload.team_member_counts !== undefined) {
    formData.append("team_member_counts", String(payload.team_member_counts));
  }

  if (payload.year_of_establishment !== undefined) {
    formData.append("year_of_establishment", String(payload.year_of_establishment));
  }

  if (payload.happy_guests_count !== undefined) {
    formData.append("happy_guests_count", String(payload.happy_guests_count));
  }

  if (payload.awards_count !== undefined) {
    formData.append("awards_count", String(payload.awards_count));
  }

  await appendCompressedImage(formData, "section_img", payload.section_img);
  await appendCompressedImage(formData, "banner_img", payload.banner_img);

  const response = await apiClient.patch(
    API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_ABOUT_US,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return parseAboutUsResponse(response.data);
};
