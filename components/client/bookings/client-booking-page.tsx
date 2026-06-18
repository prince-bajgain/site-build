"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { BookingTopBar } from "./booking-top-bar"
import { QuickActionsPanel } from "../dashboard/quick-actions-panel"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"
import { BookingStatCards } from "./booking-stat-cards"
import { useState } from "react"
import { useBookedRooms } from "@/hooks/client/useBookedRooms"

export function ClientBookingPageContent() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const { metrics, isLoading } = useDashboardKpi();

  const {data:rooms} = useBookedRooms(true);
  const { rows: allBookings} = useDashboardRoomBookings();
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings(filters);

  return (
    <section className="space-y-4">
      <BookingTopBar />
      <BookingStatCards metrics={metrics} />
      <QuickActionsPanel />
      <RoomBookingsPanel
        rows={rows}
        allRows = {allBookings}
        rooms={rooms}
        isLoading={isBookingsLoading}
        onFilterChange={setFilters}
      />
    </section>
  )
}
