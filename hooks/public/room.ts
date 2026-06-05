import { getRoomBySlug, getRoomFacilityCategories, getRooms } from "@/services/public/room.api";
import { useQuery } from "@tanstack/react-query";

//Get All Room
export const useRooms = () => {
  return useQuery({
    queryKey: ["rooms"],
    queryFn: getRooms,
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