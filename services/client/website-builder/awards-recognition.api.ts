import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { AwardSchema, AwardsListSchema, type AwardApiItem } from "@/schema/public/awards";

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
};

export type CreateAwardRecognitionPayload = {
  title: string;
  description: string;
  is_visible?: boolean;
};

export const getAwardsRecognition = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_AWARDS_RECOGNITION);
  return parseAwardsListResponse(response.data);
};

export const getAwardRecognitionById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.GET_AWARD_RECOGNITION}${id}/`);
  return parseAwardResponse(response.data);
};

export const createAwardRecognition = async (payload: CreateAwardRecognitionPayload) => {
  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.AWARDS_RECOGNITION_BASE, payload);
  return parseAwardResponse(response.data);
};

export const updateAwardRecognition = async (
  id: number | string,
  payload: UpdateAwardRecognitionPayload,
) => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_AWARD_RECOGNITION}${id}/`,
    payload,
  );

  return parseAwardResponse(response.data);
};

export const deleteAwardRecognition = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.DELETE_AWARD_RECOGNITION}${id}/`);
};