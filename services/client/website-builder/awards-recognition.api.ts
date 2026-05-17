import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { AwardSchema, AwardsListSchema, type AwardApiItem } from "@/schema/public/awards";
import { appendCompressedImage } from "@/lib/image-upload";

type AwardsRecognitionResponse = {
  data?: unknown;
};

const parseAwardsListResponse = (raw: unknown): AwardApiItem[] => {
  if (Array.isArray(raw)) {
    return AwardsListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as AwardsRecognitionResponse) : {};
  return AwardsListSchema.parse(payload.data ?? []);
};

const parseAwardResponse = (raw: unknown): AwardApiItem => {
  const payload = raw && typeof raw === "object" ? (raw as AwardsRecognitionResponse) : {};
  const data = payload?.data && typeof payload.data === "object" ? payload.data : payload;

  return AwardSchema.parse(data);
};

export type UpdateAwardRecognitionPayload = {
  title?: string;
  description?: string;
  is_visible?: boolean;
  image?: File | null;
};

export type CreateAwardRecognitionPayload = {
  title: string;
  description: string;
  is_visible?: boolean;
  image?: File | null;
};

export const getAwardsRecognition = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE);
  return parseAwardsListResponse(response.data);
};

export const getAwardRecognitionById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE}${id}/`);
  return parseAwardResponse(response.data);
};

export const createAwardRecognition = async (payload: CreateAwardRecognitionPayload) => {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("description", payload.description);
  formData.append("is_visible", payload.is_visible === false ? "False" : "True");
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return parseAwardResponse(response.data);
};

export const updateAwardRecognition = async (
  id: number | string,
  payload: UpdateAwardRecognitionPayload,
) => {
  const formData = new FormData();

  if (payload.title !== undefined) {
    formData.append("title", payload.title);
  }

  if (payload.description !== undefined) {
    formData.append("description", payload.description);
  }

  if (payload.is_visible !== undefined) {
    formData.append("is_visible", payload.is_visible ? "True" : "False");
  }

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return parseAwardResponse(response.data);
};

export const deleteAwardRecognition = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE}${id}/`);
};