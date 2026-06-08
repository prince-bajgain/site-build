import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
import { CreateRoomTypePayload,RoomImageApiItem, RoomTypeApiItem, UpdateRoomImagePayload, UpdateRoomTypePayload } from "@/types/client/website-builder/room-categories.types";

type ApiWrappedResponse
<T> = {
  data?: T;
};

const unwrapData = <T>(raw: unknown): T => {
  if (raw && typeof raw === "object" && "data" in raw) {
    return ((raw as ApiWrappedResponse<T>).data ?? raw) as T;
  }

  return raw as T;
};

export const getRoomTypes = async (): Promise<RoomTypeApiItem[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_TYPE_BASE);
  const payload = unwrapData<unknown>(response.data);
  return Array.isArray(payload) ? (payload as RoomTypeApiItem[]) : [];
};

export const getRoomTypeById = async (id: number | string): Promise<RoomTypeApiItem> => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_TYPE_BASE}${id}/`);
  return unwrapData<RoomTypeApiItem>(response.data);
};

export const createRoomType = async (payload: CreateRoomTypePayload): Promise<RoomTypeApiItem> => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("starting_price", String(payload.startingPrice));
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_TYPE_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return unwrapData<RoomTypeApiItem>(response.data);
};

export const updateRoomType = async (
  id: number | string,
  payload: UpdateRoomTypePayload,
): Promise<RoomTypeApiItem> => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.startingPrice !== undefined) {
    formData.append("starting_price", String(payload.startingPrice));
  }

  await appendCompressedImage(formData, "image", payload.image);

  if (payload.isVisible !== undefined) {
    formData.append("is_visible", String(payload.isVisible));
  }

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_TYPE_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return unwrapData<RoomTypeApiItem>(response.data);
};

export const deleteRoomType = async (id: number | string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_TYPE_BASE}${id}/`);
};
