import { useQuery } from "@tanstack/react-query";
import { getReservations } from "@/services/client/dashboard/reservation.api";

type ReservationFilters = {
  room?: number;
  search?: string;
};

export const useReservations = (filters?: ReservationFilters) => {
  return useQuery({
    queryKey: ["reservations", filters],
    queryFn: () => getReservations(filters),
  });
};