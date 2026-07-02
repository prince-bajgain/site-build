import { RoomDetailResponseSchema, RoomFacilityCategoryResponseSchema, RoomFacilityItemsResponseSchema, RoomsResponseSchema, RoomTypesResponseSchema } from "@/schema/public/room";
import apiClient from "../axios-api-client";
import { API_ENDPOINTS } from "../api.config";

const ROOMS_PAGE_SIZE = 10; 

export const getRooms = async (roomTypeId?: number, page: number = 1) => {
  let url = API_ENDPOINTS.ROOM.GET_ALL_ROOMS(page);
  if (roomTypeId) {
    url += `&room_type=${roomTypeId}`;
  }
  const res = await apiClient.get(url);
  const api = res.data.data;

  return {
    results: api.results ?? [],
    count: api.count ?? 0,
    totalPages: Math.ceil((api.count ?? 0) / ROOMS_PAGE_SIZE),
    currentPage: page,
    hasNext: !!api.next,
    hasPrevious: !!api.previous,
  };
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