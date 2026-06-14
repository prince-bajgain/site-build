"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { BookingTopBar } from "./booking-top-bar"
import { QuickActionsPanel } from "../dashboard/quick-actions-panel"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { KpiStatCards } from "../dashboard/kpi-stat-cards"
import { useDashboardStats } from "@/hooks/client/dashboard/useDashboardStats"

export function ClientBookingPageContent() {
  const { data: cards, isLoading: isLoadingStats } = useDashboardStats();
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings()

  return (
    <section className="space-y-4">
      <BookingTopBar />
      <KpiStatCards metrics={cards} isLoading={isLoadingStats} />

      <QuickActionsPanel />
      <RoomBookingsPanel rows={rows} isLoading={isBookingsLoading} />
    </section>
  )
}
