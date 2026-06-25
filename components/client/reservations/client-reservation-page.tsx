"use client"

import { useDashboardRoomBookings } from "@/hooks/client/dashboard/useDashboardRoomBookings"
import { useDashboardKpi } from "@/hooks/client/dashboard/useDashboardKpi"
import { useEffect, useState } from "react"
import { useBookedRooms } from "@/hooks/client/useBookedRooms"
import { ReservationStatCards } from "./reservation-stat-cards"
import { QuickActionsPanel } from "./quick-actions-panel"
import { ReservaationTopBar } from "./reservation-top-bar"
import { ReservationsPanel } from "./reservations-panel"
import { useReservations } from "@/hooks/client/reservations/useReservations"

export function ClientReservationsPageContent() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const { metrics} = useDashboardKpi();

  const {data:rooms} = useBookedRooms();
  const { data: allReservations} = useReservations();
  const { data: reservations, isLoading: isReservationsLoading } = useReservations(filters)

  useEffect(()=>{
     console.log("Reservations",allReservations);
     
  },[allReservations])

  return (
    <section className="space-y-4">
      <ReservaationTopBar />
      <ReservationStatCards metrics={metrics} />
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
