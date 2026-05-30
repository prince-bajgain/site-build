import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";

export type RoomApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  price: number;
  main_image?: string | File | null | undefined;
  capacity: number;
  room_number: string;
  floor:number;
  facilities: string[];
  room_type?: string;
  is_visible?: boolean;
};

export type CreateRoomPayload = {
  name: string;
  price: number;
  room_number: string;
  room_type: string;
  main_image: File | null | undefined;
  capacity: string;
  floor:string;
  facilities: string[];
};

export type UpdateRoomPayload = {
  name?: string;
  price?: number;
  room_number?: string;
  room_type?: string;
  main_image?: File | null | undefined;
  capacity?: string;
  floor?:string;
  facilities?: string[];
};

export const getRooms = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE);
  return response.data as RoomApiItem[];
};

export const getRoomById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE}${id}/`);
  return response.data as RoomApiItem;
};

export const createRoom = async (payload: CreateRoomPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("room_type", payload.room_type);
  formData.append("price", String(payload.price));
  formData.append("room_number", payload.room_number);
    formData.append("capacity", payload.capacity);
    formData.append("floor", payload.floor);
    await appendCompressedImage(formData, "main_image", payload.main_image);  
  formData.append("facilities", JSON.stringify(payload.facilities));
  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data as RoomApiItem;
};

export const updateRoom = async (
  id: number | string,
  payload: UpdateRoomPayload,
) => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.price!== undefined) {
    formData.append("price", payload.price.toString());
  }

    if (payload.room_number!== undefined) {
    formData.append("room_number", payload.room_number);
  }

    if (payload.capacity!== undefined) {
    formData.append("capacity", payload.capacity);
  }

    if (payload.floor!== undefined) {
    formData.append("floor", payload.floor);
  }

  if (payload.room_type !== undefined) {
    formData.append("room_type", payload.room_type);
  }

  await appendCompressedImage(formData, "main_image", payload.main_image);

    if (payload.facilities !== undefined) {
    formData.append("facilities", JSON.stringify(payload.facilities));
  }

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data as RoomApiItem;
};

export const deleteRoom = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE}${id}/`);
};
