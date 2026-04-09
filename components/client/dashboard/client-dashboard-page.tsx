import {
  dashboardMetrics,
  quickActions,
  roomBookingRows,
} from "@/lib/client/dashboard.data"

import { DashboardTopBar } from "./dashboard-top-bar"
import { KpiStatCards } from "./kpi-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { RoomBookingsPanel } from "./room-bookings-panel"

export function ClientDashboardPageContent() {
  return (
    <section className="space-y-4">
      <DashboardTopBar userName="Pramesh Katuwal" />
      <KpiStatCards metrics={dashboardMetrics} />
      <QuickActionsPanel actions={quickActions} />
      <RoomBookingsPanel rows={roomBookingRows} />
    </section>
  )
}
