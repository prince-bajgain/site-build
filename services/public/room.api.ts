import { RoomDetailResponseSchema, RoomFacilityCategoryResponseSchema, RoomsResponseSchema } from "@/schema/public/room";
import apiClient from "../axios-api-client";

//Get All Room
export const getRooms = async () => {
  const res = await apiClient.get("/api/v1/public/rooms/");
  console.log("roomget->", res.data);
  
  // Return the results array directly from the API response
  return res.data.data.results;
};

//Get Single Room By Slug
export const getRoomBySlug = async (slug: string) => {
  const res = await apiClient.get(
    `/api/v1/public/rooms/${slug}/`
  );

  return RoomDetailResponseSchema.parse(res.data);
};

//Get All Room Facility Category
export const getRoomFacilityCategories = async () => {
  const res = await apiClient.get(
    "/api/v1/public/room-facilities-categories/"
  );

  return RoomFacilityCategoryResponseSchema.parse(res.data);
};