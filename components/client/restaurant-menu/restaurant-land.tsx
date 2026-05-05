import {
  dashboardMetrics,
  roomBookingRows,
} from "@/lib/client/dashboard.data"

import { DashboardTopBar } from "./dashboard-top-bar"
import { KpiStatCards } from "./kpi-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { RoomBookingsPanel } from "./room-bookings-panel"

export function RestaurantLandPageContent() {
  return (
    <section className="space-y-4">
      <DashboardTopBar />
      <KpiStatCards metrics={dashboardMetrics} />
      <QuickActionsPanel />
      <RoomBookingsPanel rows={roomBookingRows} />
    </section>
  )
}
