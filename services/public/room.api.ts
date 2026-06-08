import { RoomDetailResponseSchema, RoomFacilityCategoryResponseSchema, RoomFacilityItemsResponseSchema, RoomsResponseSchema, RoomTypesResponseSchema } from "@/schema/public/room";
import apiClient from "../axios-api-client";
import { API_ENDPOINTS } from "../api.config";

//Get All Room with optional filter and pagination
export const getRooms = async (roomTypeId?: number, page: number = 1) => {
  let url = API_ENDPOINTS.ROOM.GET_ALL_ROOMS(page);
  if (roomTypeId) {
    url += `&room_type=${roomTypeId}`;
  }
  const res = await apiClient.get(url);
  console.log("Rooms Data:",res.data.data.results)
  console.log("roomget->", res.data);
  
  // Return the full data object with pagination info
  return res.data.data.results;
};

//Get Single Room By Slug
export const getRoomBySlug = async (slug: string) => {
  let url = API_ENDPOINTS.ROOM.GET_SPECIFIC_ROOM(slug);
  const res = await apiClient.get(
    url
  );

  return RoomDetailResponseSchema.parse(res.data);
};

//Get All Room Facility Category
export const getRoomFacilityCategories = async () => {
  const res = await apiClient.get(
    API_ENDPOINTS.ROOM.GET_ROOM_FACILITY_CATEGORIES
  );

  return RoomFacilityCategoryResponseSchema.parse(res.data);
};

//Get All Room Types
export const getRoomTypes = async () => {
  const res = await apiClient.get(API_ENDPOINTS.ROOM.GET_ROOM_TYPES);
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
    API_ENDPOINTS.ROOM.GET_ROOM_FACILITY_ITEMS
  );

  return RoomFacilityItemsResponseSchema.parse(res.data);
};

