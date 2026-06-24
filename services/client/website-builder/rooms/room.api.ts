import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
import { CreateRoomPayload, UpdateRoomPayload, RoomApiItem, UploadOtherImagePayload, UploadOtherImageAPIResponse } from "@/types/client/website-builder/room-payload.types";

type RoomsApiResponse = {
  results?: RoomApiItem[];
  data?: RoomApiItem[];
};

const normalizeRoomsResponse = (raw: any): RoomApiItem[] => {
  if (Array.isArray(raw)) {
    return raw as RoomApiItem[];
  }

  if (raw && typeof raw === "object") {
    if (Array.isArray(raw.results)) {
      return raw.results;
    }

    if (Array.isArray(raw.data)) {
      return raw.data;
    }

    if (raw.data && typeof raw.data === "object" && Array.isArray(raw.data.results)) {
      return raw.data.results;
    }
  }

  return [];
};

export const getRooms = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE);
  return normalizeRoomsResponse(response.data);
};

export const getRoomDashboardData = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_DASHBOARD_DATA);
  return response.data;
};

export const getRoomsbyParams = async (isBooked?: boolean) => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE, {
    params: {
      is_booked: isBooked,
      page_size: 50,
    },
  });

  return normalizeRoomsResponse(response.data);
};

export const getRoomById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE}${id}/`);
  return response.data as RoomApiItem;
};


export const createRoom = async (payload: CreateRoomPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("room_type", String(payload.room_type));
  formData.append("price", String(payload.price));
  formData.append("room_number", payload.room_number);
  formData.append("capacity", String(payload.capacity));
  formData.append("floor", String(payload.floor));
  await appendCompressedImage(formData, "main_image", payload.main_image);

  payload.facilities.forEach((facility) => {
    formData.append("facilities[]", String(facility));
  });

  if (payload.menu_items) {
    payload.menu_items.forEach((item) => {
      formData.append("menu_items[]", String(item));
    });
  }
  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.data as RoomApiItem;
};

export const uploadOtherImage = async (payload: UploadOtherImagePayload) => {
  const formData = new FormData();
  console.log("room", payload.room, typeof payload.room);
  formData.append("room", String(payload.room));

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.OTHER_IMAGE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  console.log("Response othe Images", response);


  return response.data as UploadOtherImageAPIResponse;
};

export const updateOtherImage = async (
  payload: UploadOtherImagePayload,
  imageId: number
) => {
  const formData = new FormData();

  formData.append("room", String(payload.room));
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.OTHER_IMAGE}${imageId}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data as UploadOtherImageAPIResponse;
};

export const updateRoom = async (
  id: number | string,
  payload: UpdateRoomPayload,
) => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.price !== undefined) {
    formData.append("price", payload.price.toString());
  }

  if (payload.room_number !== undefined) {
    formData.append("room_number", payload.room_number);
  }

  if (payload.capacity !== undefined) {
    formData.append("capacity", String(payload.capacity));
  }

  if (payload.floor !== undefined) {
    formData.append("floor", String(payload.floor));
  }

  if (payload.room_type !== undefined) {
    formData.append("room_type", String(payload.room_type));
  }

  await appendCompressedImage(formData, "main_image", payload.main_image);

  if (payload.facilities !== undefined) {
    payload.facilities.forEach((facility) => {
      formData.append("facilities[]", String(facility));
    });
  }

  if (payload.menu_items !== undefined) {
    payload.menu_items.forEach((item) => {
      formData.append("menu_items[]", String(item));
    });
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

  return response.data.data as RoomApiItem;
};

export const deleteRoom = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.ROOM_BASE}${id}/`);
};

export const deleteOtherImage = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.OTHER_IMAGE}${id}/`);
};
