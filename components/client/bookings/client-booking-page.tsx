"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"

import { BookingTopBar } from "./booking-top-bar"
import { QuickActionsPanel } from "../dashboard/quick-actions-panel"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { KpiStatCards } from "../dashboard/kpi-stat-cards"

export function ClientBookingPageContent() {
  const { metrics, isLoading } = useDashboardKpi()
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings()

  return (
    <section className="space-y-4">
      <BookingTopBar />
      <KpiStatCards metrics={metrics} isLoading={isLoading} />

      <QuickActionsPanel />
      <RoomBookingsPanel rows={rows} isLoading={isBookingsLoading} />
    </section>
  )
}
