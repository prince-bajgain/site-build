"use client"
import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { DashboardTopBar } from "./dashboard-top-bar"
import { KpiStatCards } from "./kpi-stat-cards"
import { RoomBookingsPanel } from "./room-bookings-panel"
import { ContactMessagesBoard } from "./ContactMessagesBoard"
import { useContactMessages } from "@/hooks/client/dashboard/useContactMessages"
import { useDashboardStats } from "@/hooks/client/dashboard/useDashboardStats"

export function ClientDashboardPageContent() {
  const { data: cards, isLoading: isLoadingStats } = useDashboardStats();
  const { data: contactMessages, isLoading: isLoadingMessages } = useContactMessages();

  const { rows, isLoading: isBookingsLoading } = useDashboardRoomBookings();


  return (
    <section className="space-y-4">
      <DashboardTopBar metrics={cards} isLoading={isLoadingStats}/>
      <KpiStatCards metrics={cards} isLoading={isLoadingStats} />
      {/* <QuickActionsPanel /> */}
      <ContactMessagesBoard messages={contactMessages} isLoading={isLoadingMessages} />
      <RoomBookingsPanel rows={rows} isLoading={isBookingsLoading} />
    </section>
  )
}
