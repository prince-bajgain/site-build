"use client"
import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { DashboardTopBar } from "./dashboard-top-bar"
import { KpiStatCards } from "./kpi-stat-cards"
import { RoomBookingsPanel } from "./room-bookings-panel"
import { ContactMessagesBoard } from "./ContactMessagesBoard"
import { useContactMessages } from "@/hooks/client/dashboard/useContactMessages"
import { useDashboardStats } from "@/hooks/client/dashboard/useDashboardStats"
import { useState } from "react"
import { useBookedRooms } from "@/hooks/client/useBookedRooms"

export function ClientDashboardPageContent() {
  const [search,setSearch] = useState("")
  const [filters, setFilters] = useState<Record<string, string>>({})
  const { data: cards, isLoading: isLoadingStats } = useDashboardStats();
  const { data: contactMessages, isLoading: isLoadingMessages } = useContactMessages({page_size: 5,search: search});

  const {rows: allRows} = useDashboardRoomBookings();
  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings(filters);
  const {data:rooms} = useBookedRooms(true);

  return (
    <section className="space-y-4">
      <DashboardTopBar metrics={cards} isLoading={isLoadingStats} />
      <KpiStatCards metrics={cards} isLoading={isLoadingStats} />
      {/* <QuickActionsPanel /> */}
      <ContactMessagesBoard search={search} messages={contactMessages} setSearch={setSearch} isLoading={isLoadingMessages} />
      <RoomBookingsPanel
        rows={rows}
        rooms={rooms || []}
        allRows={allRows}
        isLoading={isBookingsLoading}
        onFilterChange={setFilters}
      />
    </section>
  )
}
