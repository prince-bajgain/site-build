import { RoomsResponseSchema } from "@/schema/public/room";
import apiClient from "../axios-api-client";

export const getRooms = async () => {
  const res = await apiClient.get("/api/v1/public/rooms/");

  return RoomsResponseSchema.parse(res.data);
};