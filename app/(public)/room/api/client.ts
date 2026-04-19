
import apiClient from "@/lib/axios";
import { RoomsSchema } from "../types/types";

// get all rooms
export const getRooms = async () => {
  const res = await apiClient.get("/api/v1/public/rooms/");

  return RoomsSchema.parse(res.data);
};

// get room by id
export const getRoomById = async (id: string) => {
  const rooms = await getRooms();
  return rooms.find((room) => room.id.toString() === id);
};
