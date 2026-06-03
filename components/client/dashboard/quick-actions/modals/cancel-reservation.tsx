"use client"

import { useId, useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"

import { useBookingTable } from "@/hooks/client/dashboard/useBookingTable"
import { getRooms } from "@/services/client/website-builder/rooms/room.api"

import { QuickActionModalShell } from "../quick-action-modal-shell"
import {
	CancelReservationForm,
	type CancelReservationRoomDetails,
} from "../sub-modals/cancel-reservation/cancel-reservation-form"

type CancelReservationModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
}

const calculateNights = (checkIn: string, checkOut: string) => {
	const start = new Date(checkIn)
	const end = new Date(checkOut)

	if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
		return "1 night"
	}

	const diffDays = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))

	return `${diffDays} night${diffDays === 1 ? "" : "s"}`
}

const formatCurrency = (value: string) => {
	const amount = Number(value)

	if (!Number.isFinite(amount)) {
		return value
	}

	return new Intl.NumberFormat("en-NP", {
		style: "currency",
		currency: "NPR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 2,
	}).format(amount)
}

export function CancelReservationModal({ open, onOpenChange }: CancelReservationModalProps) {
	const [selectedBookingId, setSelectedBookingId] = useState("")
	const roomSelectId = useId()
	
	const { rows, isLoading: isLoadingBookings } = useBookingTable({
		enabled: open,
		statuses: ["pending", "booked"],
	})

	const { isLoading: isLoadingRooms } = useQuery({
		queryKey: ["client", "dashboard", "rooms"],
		queryFn: getRooms,
		enabled: open,
	})

	const isLoading = isLoadingBookings || isLoadingRooms

	const roomOptions: CancelReservationRoomDetails[] = useMemo(
		() =>
			rows.map((booking) => ({
				value: booking.id,
				label: `Room - ${booking.roomNo}`,
				guestName: booking.guestName,
				guestPhone: booking.raw.phone,
				checkedInDate: booking.checkIn,
				checkedOutDate: booking.checkOut,
				nights: calculateNights(booking.checkIn, booking.checkOut),
				roomCharges: booking.amount,
				foodServices: formatCurrency("0"),
				totalAmount: booking.amount,
			})),
		[rows]
	)

	const selectedRoomDetails = roomOptions.find((room) => room.value === selectedBookingId)

	const handleModalOpenChange = (nextOpen: boolean) => {
		if (!nextOpen) {
			setSelectedBookingId("")
		}

		onOpenChange(nextOpen)
	}

	return (
		<QuickActionModalShell
			open={open}
			onOpenChange={handleModalOpenChange}
			title="Cancel Reservation"
			description="Select a room reservation to cancel."
			selectLabel="Select Hotel Room"
			selectedRoom={selectedBookingId}
			onSelectedRoomChange={setSelectedBookingId}
			roomOptions={roomOptions}
			roomSelectId={roomSelectId}
			selectPlaceholder={isLoading ? "Loading bookings..." : "Choose room"}
		>
			{selectedRoomDetails ? (
				<CancelReservationForm 
					key={selectedBookingId}
					room={selectedRoomDetails} 
					onCancel={() => handleModalOpenChange(false)} 
				/>
			) : (
				<div className="rounded-none border border-dashed border-border/60 p-4 text-sm text-muted-foreground">
					Select a booking to continue.
				</div>
			)}
		</QuickActionModalShell>
	)
}
