"use client"

import { useId, useState } from "react"

import { QuickActionModalShell } from "../quick-action-modal-shell"
import {
	CancelReservationForm,
	type CancelReservationRoomDetails,
} from "../sub-modals/cancel-reservation/cancel-reservation-form"

type CancelReservationModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
}

const cancelReservationRoomOptions: CancelReservationRoomDetails[] = [
	{
		value: "reservation-room-202",
		label: "Room - 202",
		guestName: "Aakash Chaudhary",
		guestPhone: "9826079749",
		checkedInDate: "2082-03-10",
		checkedOutDate: "2082-03-14",
		nights: "3 nights",
		roomCharges: "Rs 16,000",
		foodServices: "Rs 1,000",
		totalAmount: "Rs 21,000",
	},
	{
		value: "reservation-room-305",
		label: "Room - 305",
		guestName: "Sujan Karki",
		guestPhone: "9845471200",
		checkedInDate: "2082-03-15",
		checkedOutDate: "2082-03-18",
		nights: "3 nights",
		roomCharges: "Rs 18,000",
		foodServices: "Rs 1,500",
		totalAmount: "Rs 24,500",
	},
]

export function CancelReservationModal({ open, onOpenChange }: CancelReservationModalProps) {
	const [selectedRoom, setSelectedRoom] = useState("")
	const roomSelectId = useId()

	const selectedRoomDetails = cancelReservationRoomOptions.find((room) => room.value === selectedRoom)

	const handleModalOpenChange = (nextOpen: boolean) => {
		if (!nextOpen) {
			setSelectedRoom("")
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
			selectedRoom={selectedRoom}
			onSelectedRoomChange={setSelectedRoom}
			roomOptions={cancelReservationRoomOptions}
			roomSelectId={roomSelectId}
			selectPlaceholder="Choose room"
		>
			{selectedRoomDetails && (
				<CancelReservationForm room={selectedRoomDetails} onCancel={() => handleModalOpenChange(false)} />
			)}
		</QuickActionModalShell>
	)
}
