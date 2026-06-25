"use client"

import { useEffect, useState } from "react"
import { useBookedRooms } from "@/hooks/client/useBookedRooms"
import { ReservationStatCards } from "./reservation-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { ReservaationTopBar } from "./reservation-top-bar"
import { ReservationsPanel } from "./reservations-panel"
import { useReservations } from "@/hooks/client/reservations/useReservations"
import { useReservationDashboard } from "@/hooks/client/reservations/useReservationDashboard"

export function ClientReservationsPageContent() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const {data: dashboardData} = useReservationDashboard();

  const {data:rooms} = useBookedRooms();
  const { data: allReservations} = useReservations();
  const { data: reservations, isLoading: isReservationsLoading } = useReservations(filters)

  useEffect(()=>{
     console.log("Reservations",allReservations);
     
  },[allReservations])

  return (
    <section className="space-y-4">
      <ReservaationTopBar />
      <ReservationStatCards data={dashboardData || {total_guests: 0,total_bookings: 0, total_completed: 0, total_ongoing: 0}} />
      <QuickActionsPanel rooms={rooms || []} allRows={allReservations || []}/>
      <ReservationsPanel
        rows={reservations || []}
        allRows = {allReservations || []}
        rooms={rooms || []}
        isLoading={isReservationsLoading}
        onFilterChange={setFilters}
      />
    </section>
  )
}
