import {
  dashboardMetrics,
  roomBookingRows,
} from "@/lib/client/dashboard.data"

import { BookingTopBar } from "./booking-top-bar"
// import { BookingStatCards } from "./booking-stat-cards"
import { QuickActionsPanel } from "../dashboard/quick-actions-panel"
import { RoomBookingsPanel } from "../dashboard/room-bookings-panel"
import { KpiStatCards } from "../dashboard/kpi-stat-cards"

export function ClientBookingPageContent() {
  return (
    <section className="space-y-4">
      <BookingTopBar />
      {/* <BookingStatCards metrics={dashboardMetrics} /> */}
      <KpiStatCards metrics={dashboardMetrics} />

      <QuickActionsPanel />
      <RoomBookingsPanel rows={roomBookingRows} />
      {/* <RoomBookingsPanel rows={roomBookingRows} /> */}
    </section>
  )
}
