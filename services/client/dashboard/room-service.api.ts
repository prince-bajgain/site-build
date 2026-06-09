import apiClient from "@/services/axios-api-client"
import API_ENDPOINTS from "@/services/api.config"

export type CreateRoomOrderPayload = {
  room: number;
  menu_items: number[];
}

export type RoomOrderResponse = {
  id: number;
  created_at: string;
  updated_at: string;
  status: string;
  room: number;
  menu_items: number[];
}

export const createRoomOrder = async (payload: CreateRoomOrderPayload): Promise<RoomOrderResponse> => {
  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_ORDERS_BASE, payload)
  return response.data
}
