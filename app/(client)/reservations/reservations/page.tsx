"use client"
import { ReservationsPanel } from '@/components/client/reservations/reservations-panel'
import { useReservations } from '@/hooks/client/reservations/useReservations';
import { useBookedRooms } from '@/hooks/client/useBookedRooms';
import { useEffect, useState } from 'react'

const ReservationLists = () => {
    const [filters, setFilters] = useState<Record<string, string>>({});

    const { data: rooms } = useBookedRooms();
    const { data: allReservations } = useReservations();
    const { data: reservations, isLoading: isReservationsLoading } = useReservations(filters)

    useEffect(()=>{
        console.log("Loading Reservations:",isReservationsLoading)
        console.log("Filters:",filters)
    },[isReservationsLoading])
    return (
        <ReservationsPanel
            rows={reservations || []}
            allRows={allReservations || []}
            rooms={rooms || []}
            isLoading={isReservationsLoading}
            onFilterChange={setFilters}
        />
    )
}

export default ReservationLists