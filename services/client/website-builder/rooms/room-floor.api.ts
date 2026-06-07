import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

type ApiResponse<T> = {
  data?: T;
};

const RoomFloorSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

const RoomFloorListSchema = z.array(RoomFloorSchema);

export type RoomFloorApiItem = z.infer<typeof RoomFloorSchema>;

type CreateRoomFloorPayload = {
  name: string;
};

type UpdateRoomFloorPayload = {
  name?: string;
};

const parseFloorListResponse = (raw: unknown): RoomFloorApiItem[] => {
  if (Array.isArray(raw)) {
    return RoomFloorListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown[]>) : {};
  return RoomFloorListSchema.parse(payload.data ?? []);
};

const parseFloorResponse = (raw: unknown): RoomFloorApiItem => {
  const payload = raw && typeof raw === "object" ? (raw as ApiResponse<unknown>) : {};
  const data = payload.data ?? raw;
  return RoomFloorSchema.parse(data);
};

export const getRoomFloors = async (): Promise<RoomFloorApiItem[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FLOORS_BASE);
  return parseFloorListResponse(response.data);
};

export const createRoomFloor = async (payload: CreateRoomFloorPayload): Promise<RoomFloorApiItem> => {
  const formData = new FormData();
  formData.append("name", payload.name);

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FLOORS_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return parseFloorResponse(response.data);
};

export const updateRoomFloor = async (
  id: number | string,
  payload: UpdateRoomFloorPayload,
): Promise<RoomFloorApiItem> => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  const response = await apiClient.patch(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FLOORS_BASE}${id}/`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return parseFloorResponse(response.data);
};

export const deleteRoomFloor = async (id: number | string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FLOORS_BASE}${id}/`);
};
