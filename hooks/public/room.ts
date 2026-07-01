import { getRoomBySlug, getRoomFacilityCategories, getRoomFacilityItems, getRooms, getRoomTypes } from "@/services/public/room.api";
import { useQuery } from "@tanstack/react-query";

//Get All Room
export const useRooms = (roomTypeId?: number, page: number = 1) => {
  return useQuery({
    queryKey: ["rooms", roomTypeId, page],   
    queryFn: () => getRooms(roomTypeId, page),
  });
};

//Get Single Room By Slug
export const useRoomDetail = (slug: string) => {
  return useQuery({
    queryKey: ["room-detail", slug],
    queryFn: () => getRoomBySlug(slug),
    enabled: !!slug,
  });
};

//Get All Room Facility Categories
export const useRoomFacilityCategories = () => {
  return useQuery({
    queryKey: ["room-facility-categories"],
    queryFn: getRoomFacilityCategories,
  });
};

//Get All Room Types
export const useRoomTypes = () => {
  return useQuery({
    queryKey: ["room-types"],
    queryFn: getRoomTypes,
  });
};

//Get All Room Facility Items
export const useRoomFacilityItems = () => {
  return useQuery({
    queryKey: ["room-facility-items"],
    queryFn: getRoomFacilityItems,
  });
};