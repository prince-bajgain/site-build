"use client"

import { useId, useState } from "react"

import { QuickActionModalShell } from "../quick-action-modal-shell"

import { EarlyCheckOutForm } from "@/components/client/dashboard/quick-actions/sub-modals/check-out/early-checkout-form"
import {
	TimelyCheckOutForm,
	type CheckOutRoomDetails,
} from "@/components/client/dashboard/quick-actions/sub-modals/check-out/timely-checkout-form"

type CheckOutModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
}

const checkOutTabs = [
	{ id: "timely", label: "Timely Check Out" },
	{ id: "early", label: "Early Check Out" },
] as const

type CheckOutType = (typeof checkOutTabs)[number]["id"]

const checkOutRoomOptions: CheckOutRoomDetails[] = [
	{
		value: "checked-in-room-202",
		label: "Room - 202",
		guestName: "Aakash Chaudhary",
		guestPhone: "9826079749",
		guestCheckInDate: "2082-03-10",
		guestCheckOutDate: "2082-03-14",
		nights: "3 nights",
		roomCharges: "Rs 16,000",
		foodServices: "Rs 1,000",
		amountPaid: "",
		totalAmount: "Rs 17,000",
		refundAmount: "Rs 4,000",
	},
	{
		value: "checked-in-room-101",
		label: "Room - 101",
		guestName: "Pramesh Katuwal",
		guestPhone: "9815364055",
		guestCheckInDate: "2082-03-12",
		guestCheckOutDate: "2082-03-16",
		nights: "4 nights",
		roomCharges: "Rs 18,000",
		foodServices: "Rs 2,000",
		amountPaid: "",
		totalAmount: "Rs 20,000",
		refundAmount: "Rs 5,000",
	},
]

export function CheckOutModal({ open, onOpenChange }: CheckOutModalProps) {
	const [activeTab, setActiveTab] = useState<CheckOutType>("timely")
	const [selectedRoom, setSelectedRoom] = useState<string>("")
	const roomSelectId = useId()

	const selectedRoomDetails = checkOutRoomOptions.find((room) => room.value === selectedRoom)

	const handleTabChange = (tabId: CheckOutType) => {
		setActiveTab(tabId)
	}

	const handleModalOpenChange = (nextOpen: boolean) => {
		if (!nextOpen) {
			setActiveTab("timely")
			setSelectedRoom("")
		}

		onOpenChange(nextOpen)
	}

	return (
		<QuickActionModalShell
			open={open}
			onOpenChange={handleModalOpenChange}
			title="Check Out"
			description="Choose a checkout type and select a checked-in room."
			tabs={checkOutTabs}
			activeTab={activeTab}
			onTabChange={(tabId) => handleTabChange(tabId as CheckOutType)}
			selectLabel="Select Hotel Room"
			selectedRoom={selectedRoom}
			onSelectedRoomChange={setSelectedRoom}
			roomOptions={checkOutRoomOptions}
			roomSelectId={roomSelectId}
			selectPlaceholder="Choose room"
		>
			{selectedRoomDetails && (
				<div className="space-y-3">
					{activeTab === "timely" ? (
						<TimelyCheckOutForm
							key={`timely-${selectedRoom}`}
							room={selectedRoomDetails}
							onCancel={() => handleModalOpenChange(false)}
						/>
					) : (
						<EarlyCheckOutForm
							key={`early-${selectedRoom}`}
							room={selectedRoomDetails}
							onCancel={() => handleModalOpenChange(false)}
						/>
					)}
				</div>
			)}
		</QuickActionModalShell>
	)
}
