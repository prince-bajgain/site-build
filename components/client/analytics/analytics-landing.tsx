"use client"

import { useEffect, useState } from "react"
import { roomBookingRows, dishBookingRows, buildDashboardMetrics, AnalyticsMetric } from "@/lib/client/analytics/analytics-row"
import { getDashboardStats } from "@/services/client/analytics/analytics.api"

import { AnalyticsTopBar } from "./anaytics-topbar"
import { AnalyticsStatCards } from "./analytics-stats"
import { BookingFirstSection, DishSecondSection } from "./analytics-table"

export function AnalyticsLandPageContent() {
  const [metrics, setMetrics] = useState<AnalyticsMetric[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats()
        setMetrics(buildDashboardMetrics(data))
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  return (
    <section className="space-y-4">
      <AnalyticsTopBar />
      {loading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[100px] animate-pulse rounded border border-border/35 bg-muted" />
          ))}
        </div>
      ) : (
        <AnalyticsStatCards metrics={metrics} />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BookingFirstSection rows={roomBookingRows} />
        <DishSecondSection rows={dishBookingRows} />
      </div>
    </section>
  )
}
