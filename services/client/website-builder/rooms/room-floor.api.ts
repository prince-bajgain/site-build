import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const RoomFloorSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

const RoomFloorListSchema = z.array(RoomFloorSchema);

export type RoomFloorApiItem = z.infer<typeof RoomFloorSchema>;

export const getFloors = async (): Promise<RoomFloorApiItem[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.ROOM_FLOORS_BASE);
  return RoomFloorListSchema.parse(Array.isArray(response.data) ? response.data : []);
};