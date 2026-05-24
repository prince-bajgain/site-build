"use client"

import { roomBookingRows } from "@/lib/client/dashboard.data"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"

import { DashboardTopBar } from "./dashboard-top-bar"
import { KpiStatCards } from "./kpi-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { RoomBookingsPanel } from "./room-bookings-panel"

export function ClientDashboardPageContent() {
  const { metrics, isLoading } = useDashboardKpi()

  return (
    <section className="space-y-4">
      <DashboardTopBar userName="Pramesh Katuwal" />
      <KpiStatCards metrics={metrics} isLoading={isLoading} />
      <QuickActionsPanel />
      <RoomBookingsPanel rows={roomBookingRows} />
    </section>
  )
}
