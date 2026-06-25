import { getReservationDashboard } from "@/services/client/dashboard/reservation.api"
import { useQuery } from "@tanstack/react-query"

export const useReservationDashboard = () => {
    return useQuery({
        queryKey: ["reservation-dashboard"],
        queryFn: getReservationDashboard,
    })
}