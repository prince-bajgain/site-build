"use client"

import { roomBookingRows,dishBookingRows,dashboardMetrics} from "@/lib/client/analytics/analytics-row"

import { AnalyticsTopBar } from "./anaytics-topbar"
import { AnalyticsStatCards } from "./analytics-stats"
import { BookingFirstSection, DishSecondSection } from "./analytics-table"

export function AnalyticsLandPageContent() {
  return (
    <section className="space-y-4">
      <AnalyticsTopBar />
      <AnalyticsStatCards metrics={dashboardMetrics} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <BookingFirstSection rows={roomBookingRows} />
            <DishSecondSection rows={dishBookingRows} />
        </div>
    </section>
  )
}
