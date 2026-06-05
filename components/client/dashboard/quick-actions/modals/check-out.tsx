"use client"

import { useEffect, useId, useMemo, useState } from "react"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { showAppToast } from "@/components/common/toaster"
import { useBookingTable } from "@/hooks/client/dashboard/useBookingTable"
import { getConfirmedBookings } from "@/services/client/dashboard/check-out.api"
// import {getRooms} from "@/services/client/website-builder/rooms/room.api"
import { checkOutBooking, updateBooking } from "@/services/client/dashboard/check-out.api"

import { QuickActionModalShell } from "../quick-action-modal-shell"

import { EarlyCheckOutForm } from "@/components/client/dashboard/quick-actions/sub-modals/check-out/early-checkout-form"
import {
	TimelyCheckOutForm,
	type CheckOutRoomDetails,
} from "@/components/client/dashboard/quick-actions/sub-modals/check-out/timely-checkout-form"

type CheckOutModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	initialBookingId?: string | null
}

const checkOutTabs = [
	{ id: "timely", label: "Timely Check Out" },
	{ id: "early", label: "Early Check Out" },
] as const

type CheckOutType = (typeof checkOutTabs)[number]["id"]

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

export function CheckOutModal({ open, onOpenChange, initialBookingId }: CheckOutModalProps) {
	const [activeTab, setActiveTab] = useState<CheckOutType>("timely")
	const [selectedBookingId, setSelectedBookingId] = useState<string>("")
	const roomSelectId = useId()
	const queryClient = useQueryClient()
	const { rows, isLoading: isLoadingBookings } = useBookingTable({
		enabled: open,
		statuses: ["confirmed"],
	})

	const {
		data: confirmedBookings = [],
		isLoading: isLoadingRooms,
	} = useQuery({
		queryKey: ["client", "dashboard", "confirmed-bookings"],
		queryFn: getConfirmedBookings,
		enabled: open,
	})
	const isLoading = isLoadingBookings || isLoadingRooms

	useEffect(() => {
		if (!open) {
			setActiveTab("timely")
			setSelectedBookingId("")
			return
		}

		if (initialBookingId) {
			setSelectedBookingId(initialBookingId)
		}
	}, [initialBookingId, open])

	const roomOptions = useMemo(
	() =>
		confirmedBookings.map((booking: { id: any; room: { room_number: any }; full_name: any; phone: any; check_in: string; check_out: string; total_price: string }) => ({
		value: String(booking.id),
		label: `Room - ${booking.room.room_number}`,
		guestName: booking.full_name,
		guestPhone: booking.phone,
		guestCheckInDate: booking.check_in,
		guestCheckOutDate: booking.check_out,
		nights: calculateNights(
			booking.check_in,
			booking.check_out
		),
		roomCharges: formatCurrency(booking.total_price),
		foodServices: formatCurrency("0"),
		amountPaid: formatCurrency(booking.total_price),
		totalAmount: formatCurrency(booking.total_price),
		refundAmount: formatCurrency("0"),
		})),
	[confirmedBookings]
	)

	const selectedRoomDetails = roomOptions.find((room: { value: string }) => room.value === selectedBookingId)

	const handleModalOpenChange = (nextOpen: boolean) => {
		if (!nextOpen) {
			setActiveTab("timely")
			setSelectedBookingId("")
		}

		onOpenChange(nextOpen)
	}

	const checkOutMutation = useMutation({
		mutationFn: async (data?: { checkOutDate?: string }) => {
			if (!selectedBookingId) {
				throw new Error("Select a booking before checking out.")
			}

			if (data?.checkOutDate && activeTab === "early") {
				const bookingRow = rows.find(r => r.id === selectedBookingId);
				if (bookingRow?.raw) {
					const { raw } = bookingRow
					await updateBooking(selectedBookingId, {
						room: typeof raw.room === "object" ? raw.room.id : Number(raw.room),
						full_name: raw.full_name,
						email: raw.email,
						phone: raw.phone,
						check_in: raw.check_in,
						check_out: data.checkOutDate,
						guests: raw.guests,
					});
				}
			}

			return checkOutBooking(selectedBookingId)
		},
		onSuccess: async (response) => {
			await queryClient.invalidateQueries({ queryKey: ["client", "dashboard", "bookings"] })

			showAppToast({
				title: "Checked Out",
				subtitle: response.message || "Guest checked out successfully",
			})

			handleModalOpenChange(false)
		},
		onError: (error: any) => {
			showAppToast({
				title: "Check Out Error",
				subtitle: error?.response?.data?.check_out?.[0] || error?.message || "Failed to check out guest",
			})
		},
	})

	return (
		<QuickActionModalShell
			open={open}
			onOpenChange={handleModalOpenChange}
			title="Check Out"
			description="Choose a checkout type and select a checked-in room."
			tabs={checkOutTabs}
			activeTab={activeTab}
			onTabChange={(tabId) => setActiveTab(tabId as CheckOutType)}
			selectLabel="Select Hotel Room"
			selectedRoom={selectedBookingId}
			onSelectedRoomChange={setSelectedBookingId}
			roomOptions={roomOptions}
			roomSelectId={roomSelectId}
			selectPlaceholder={isLoading ? "Loading bookings..." : "Choose room"}
		>
			{selectedRoomDetails && (
				<div className="space-y-3">
					{activeTab === "timely" ? (
						<TimelyCheckOutForm
							key={`timely-${selectedBookingId}`}
							room={selectedRoomDetails}
							isSaving={checkOutMutation.isPending}
							onCancel={() => handleModalOpenChange(false)}
							onSubmit={async () => {
								await checkOutMutation.mutateAsync({})
							}}
						/>
					) : (
						<EarlyCheckOutForm
							key={`early-${selectedBookingId}`}
							room={selectedRoomDetails}
							isSaving={checkOutMutation.isPending}
							onCancel={() => handleModalOpenChange(false)}
							onSubmit={async (data) => {
								await checkOutMutation.mutateAsync(data)
							}}
						/>
					)}
				</div>
			)}
		</QuickActionModalShell>
	)
}
