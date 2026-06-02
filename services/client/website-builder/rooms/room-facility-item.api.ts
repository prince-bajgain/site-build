import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

type ApiResponse<T> = {
  data?: T;
};

const RoomFacilityItemSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  category: z.number(),
});

const RoomFacilityItemListSchema = z.array(RoomFacilityItemSchema);

export type RoomFacilityItemApiItem = z.infer<typeof RoomFacilityItemSchema>;

type CreateRoomFacilityItemPayload = {
  name: string;
  category: number;
};

type UpdateRoomFacilityItemPayload = {
  name?: string;
  category?: number;
};

const parseItemsResponse = (raw: unknown): RoomFacilityItemApiItem[] => {
  if (Array.isArray(raw)) {
    return RoomFacilityItemListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown[]>) : {};
  return RoomFacilityItemListSchema.parse(payload.data ?? []);
};

const parseItemResponse = (raw: unknown): RoomFacilityItemApiItem => {
  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown>) : {};
  const data = payload.data ?? raw;
  return RoomFacilityItemSchema.parse(data);
};

export const getRoomFacilityItems = async (): Promise<RoomFacilityItemApiItem[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_ITEM_BASE);
  return parseItemsResponse(response.data);
};

export const createRoomFacilityItem = async (
  payload: CreateRoomFacilityItemPayload,
): Promise<RoomFacilityItemApiItem> => {
  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_ITEM_BASE, payload);
  return parseItemResponse(response.data);
};

export const updateRoomFacilityItem = async (
  id: number | string,
  payload: UpdateRoomFacilityItemPayload,
): Promise<RoomFacilityItemApiItem> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_ITEM_BASE}${id}/`,
    payload,
  );

  return parseItemResponse(response.data);
};

export const deleteRoomFacilityItem = async (id: number | string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_ITEM_BASE}${id}/`);
};
