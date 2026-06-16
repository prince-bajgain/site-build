import { useBookingTable } from "./useBookingTable";

export const useDashboardRoomBookings = (
  filters?: Record<string, string>
) => {
  return useBookingTable({
    filters,
  })
}
