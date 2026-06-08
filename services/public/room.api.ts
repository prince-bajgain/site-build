import { RoomDetailResponseSchema, RoomFacilityCategoryResponseSchema, RoomFacilityItemsResponseSchema, RoomsResponseSchema, RoomTypesResponseSchema } from "@/schema/public/room";
import apiClient from "../axios-api-client";

//Get All Room with optional filter and pagination
export const getRooms = async (roomTypeId?: number, page: number = 1) => {
  let url = `/api/v1/public/rooms/?page=${page}`;
  if (roomTypeId) {
    url += `&room_type=${roomTypeId}`;
  }
  const res = await apiClient.get(url);
  console.log("roomget->", res.data);
  
  // Return the full data object with pagination info
  return res.data.data;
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

//Get All Room Types
export const getRoomTypes = async () => {
  const res = await apiClient.get("/api/v1/public/room-types/");
  console.log("roomtypeget->", res.data);

  // Handle both array and wrapped response formats
  if (Array.isArray(res.data)) {
    return res.data;
  } else if (res.data.data && Array.isArray(res.data.data)) {
    return res.data.data;
  } else if (res.data.data && res.data.data.results) {
    return res.data.data.results;
  }
  return res.data;
};

// Get all room facilities items
export const getRoomFacilityItems = async () => {
  const res = await apiClient.get(
    "/api/v1/public/room-facilities-items/"
  );

  return RoomFacilityItemsResponseSchema.parse(res.data);
};

