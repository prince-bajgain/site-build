import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

type ApiResponse<T> = {
  data?: T;
};

const RoomFacilityCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

const RoomFacilityCategoryListSchema = z.array(RoomFacilityCategorySchema);

export type RoomFacilityCategory = z.infer<typeof RoomFacilityCategorySchema>;

type CreateCategoryPayload = {
  name: string;
};

type UpdateCategoryPayload = {
  name?: string;
};

const parseCategoriesResponse = (raw: unknown): RoomFacilityCategory[] => {
  if (Array.isArray(raw)) {
    return RoomFacilityCategoryListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown[]>) : {};
  return RoomFacilityCategoryListSchema.parse(payload.data ?? []);
};

const parseCategoryResponse = (raw: unknown): RoomFacilityCategory => {
  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown>) : {};
  const data = payload.data ?? raw;
  return RoomFacilityCategorySchema.parse(data);
};

export const getRoomFacilityCategories = async (): Promise<RoomFacilityCategory[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_CATEGORY_BASE);
  return parseCategoriesResponse(response.data);
};

export const createRoomFacilityCategory = async (
  payload: CreateCategoryPayload
): Promise<RoomFacilityCategory> => {
  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_CATEGORY_BASE,
    payload
  );
  return parseCategoryResponse(response.data);
};

export const updateRoomFacilityCategory = async (
  id: number | string,
  payload: UpdateCategoryPayload
): Promise<RoomFacilityCategory> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_CATEGORY_BASE}${id}/`,
    payload
  );
  return parseCategoryResponse(response.data);
};

export const deleteRoomFacilityCategory = async (id: number | string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_CATEGORY_BASE}${id}/`);
};
