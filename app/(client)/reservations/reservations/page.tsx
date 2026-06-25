"use client"
import { ReservationsPanel } from '@/components/client/reservations/reservations-panel'
import { useReservations } from '@/hooks/client/reservations/useReservations';
import { useBookedRooms } from '@/hooks/client/useBookedRooms';
import { useState } from 'react'

const ReservationLists = () => {
    const [filters, setFilters] = useState<Record<string, string>>({});

    const { data: rooms } = useBookedRooms();
    const { data: allReservations } = useReservations();
    const { data: reservations, isLoading: isReservationsLoading } = useReservations(filters)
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