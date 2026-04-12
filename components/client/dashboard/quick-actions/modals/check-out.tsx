"use client"

import { useId, useState } from "react"

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"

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
		<Dialog open={open} onOpenChange={handleModalOpenChange}>
			<DialogContent className="max-h-[88vh] max-w-[calc(100%-2rem)] gap-3 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-140 sm:p-5" showCloseButton>
				<DialogHeader className="gap-0 border-b border-border pb-3">
					<DialogTitle className="text-2xl font-semibold text-foreground">Check Out</DialogTitle>
					<DialogDescription className="sr-only">
						Choose a checkout type and select a checked-in room.
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-4">
					<div className="flex items-center gap-8 border-b border-border">
						{checkOutTabs.map((tab) => (
							<button
								key={tab.id}
								type="button"
								onClick={() => handleTabChange(tab.id)}
								className={`-mb-px border-b pb-2 text-base transition-colors ${
									activeTab === tab.id
										? "border-foreground font-medium text-foreground"
										: "border-transparent text-muted-foreground hover:text-foreground"
								}`}
							>
								{tab.label}
							</button>
						))}
					</div>

					<div className="space-y-2">
						<label htmlFor={roomSelectId} className="text-sm text-neutral-8">
							Select Hotel Room
						</label>

						<Select value={selectedRoom} onValueChange={setSelectedRoom}>
							<SelectTrigger
								id={roomSelectId}
								className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
							>
								<SelectValue placeholder="Choose room" />
							</SelectTrigger>
							<SelectContent>
								{checkOutRoomOptions.map((room) => (
									<SelectItem key={room.value} value={room.value}>
										{room.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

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
				</div>
			</DialogContent>
		</Dialog>
	)
}
