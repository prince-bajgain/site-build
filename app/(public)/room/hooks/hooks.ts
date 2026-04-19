
import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api/client";


export const useRooms = () => {
  return useQuery({
    queryKey: ["rooms"],
    queryFn: getRooms,
    staleTime: 1000 * 60 * 5,
  });
};