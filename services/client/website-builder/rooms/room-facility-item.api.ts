import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const RoomFacilityItemSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  category: z.number(),
});

const RoomFacilityItemListSchema = z.array(RoomFacilityItemSchema);

export type RoomFacilityItemApiItem = z.infer<typeof RoomFacilityItemSchema>;

export const getRoomFacilityItems = async (): Promise<RoomFacilityItemApiItem[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FACILITIES_ITEM_BASE);
  return RoomFacilityItemListSchema.parse(Array.isArray(response.data) ? response.data : []);
};