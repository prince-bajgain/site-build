import { getRoomsbyParams } from "@/services/client/website-builder/rooms/room.api"
import { useQuery } from "@tanstack/react-query"

export const useBookedRooms = (isBooked?: boolean) => {
  return useQuery({
    queryKey: ["bookedRooms", isBooked],
    queryFn: () => getRoomsbyParams(isBooked),
  })
}