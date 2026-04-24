
import publicApiClient from "@/services/public/public-api-client";
import { RoomsSchema } from "../../schema/public/room";

// get all rooms
export const getRooms = async () => {
  const res = await publicApiClient.get("/v1/public/rooms/");

  return RoomsSchema.parse(res.data);
};

// get room by id
export const getRoomById = async (id: string) => {
  const rooms = await getRooms();
  return rooms.find((room) => room.id.toString() === id);
};
