"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { BookingTopBar } from "./booking-top-bar"
import { QuickActionsPanel } from "../dashboard/quick-actions-panel"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"
import { BookingStatCards } from "./booking-stat-cards"

export function ClientBookingPageContent() {
  const { metrics, isLoading } = useDashboardKpi();
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings();

  return (
    <section className="space-y-4">
      <BookingTopBar />
      <BookingStatCards metrics={metrics} />

      <QuickActionsPanel />
      <RoomBookingsPanel rows={rows} isLoading={isBookingsLoading} />
    </section>
  )
}
