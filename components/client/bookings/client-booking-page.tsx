"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { BookingTopBar } from "./booking-top-bar"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"
import { useEffect, useState } from "react"
import { useBookedRooms } from "@/hooks/client/useBookedRooms"

export function ClientBookingPageContent() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const { metrics, isLoading } = useDashboardKpi();

  const {data:rooms} = useBookedRooms();
  const { rows: allBookings} = useDashboardRoomBookings();
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings(filters);

  useEffect(()=>{
    console.log("All Booking Rows:",rows)
  },[rows])

  return (
    <section className="space-y-4">
      <BookingTopBar />
      <RoomBookingsPanel
        rows={rows}
        allRows = {allBookings}
        rooms={rooms || []}
        isLoading={isBookingsLoading}
        onFilterChange={setFilters}
      />
    </section>
  )
}
