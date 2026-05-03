import {
  dashboardMetrics,
  roomBookingRows,
} from "@/lib/client/dashboard.data"

import { BookingTopBar } from "./booking-top-bar"
import { BookingStatCards } from "./booking-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { RoomBookingsPanel } from "./room-bookings-panel"

export function ClientBookingPageContent() {
  return (
    <section className="space-y-4">
      <BookingTopBar />
      <BookingStatCards metrics={dashboardMetrics} />
      <QuickActionsPanel />
      <RoomBookingsPanel rows={roomBookingRows} />
    </section>
  )
}
