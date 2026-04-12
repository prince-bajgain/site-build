"use client"

import { useId, useState } from "react"
import { CalendarDays } from "lucide-react"

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { showAppToast } from "@/components/common/toaster"

type CheckOutModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
}

const checkOutTabs = [
	{ id: "timely", label: "Timely Check Out" },
	{ id: "early", label: "Early Check Out" },
] as const

type CheckOutType = (typeof checkOutTabs)[number]["id"]

type CheckOutRoomDetails = {
	value: string
	label: string
	roomType: string
	floor: string
	nightlyRate: string
	guestName: string
	guestPhone: string
	guestCheckInDate: string
	scheduledCheckOutDate: string
	guestCount: string
	totalAmount: string
	amountDue: string
}

const checkOutRoomOptions: CheckOutRoomDetails[] = [
	{
		value: "checked-in-room-202",
		label: "Room - 202",
		roomType: "Standard Room",
		floor: "Floor 1",
		nightlyRate: "Rs 4,000",
		guestName: "Pramesh Katuwal",
		guestPhone: "9815364055",
		guestCheckInDate: "2026-04-11",
		scheduledCheckOutDate: "2026-04-15",
		guestCount: "2",
		totalAmount: "Rs 21,000",
		amountDue: "Rs 4,000",
	},
	{
		value: "checked-in-room-101",
		label: "Room - 101",
		roomType: "Deluxe Room",
		floor: "Floor 1",
		nightlyRate: "Rs 5,500",
		guestName: "Aakash Sharma",
		guestPhone: "9812345678",
		guestCheckInDate: "2026-04-12",
		scheduledCheckOutDate: "2026-04-14",
		guestCount: "2",
		totalAmount: "Rs 24,000",
		amountDue: "Rs 5,000",
	},
]

export function CheckOutModal({ open, onOpenChange }: CheckOutModalProps) {
	const [activeTab, setActiveTab] = useState<CheckOutType>("timely")
	const [selectedRoom, setSelectedRoom] = useState<string>("")
	const roomSelectId = useId()

	const selectedRoomDetails = checkOutRoomOptions.find((room) => room.value === selectedRoom)
	const checkOutDate =
		activeTab === "early" ? "2026-04-13" : selectedRoomDetails?.scheduledCheckOutDate ?? ""

	const handleTabChange = (tabId: CheckOutType) => {
		setActiveTab(tabId)
	}

	const handleCheckOutClick = () => {
		handleModalOpenChange(false)
		showAppToast({
			title: "Checked Out",
			subtitle: "Guest checked out successfully",
		})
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
							<SelectTrigger id={roomSelectId} className="h-10 rounded-none border-border/60 text-sm">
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
						<div className="space-y-3 border-t border-border pt-2">
							<h3 className="text-base font-medium text-neutral-8">Guest Information</h3>

							<div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
								<div className="space-y-1">
									<label className="text-xs text-muted-foreground">Full Name</label>
									<Input defaultValue={selectedRoomDetails.guestName} className="h-10 rounded-none" readOnly />
								</div>

								<div className="space-y-1">
									<label className="text-xs text-muted-foreground">Guest Phone Number</label>
									<Input defaultValue={selectedRoomDetails.guestPhone} className="h-10 rounded-none" readOnly />
								</div>

								<div className="space-y-1">
									<label className="text-xs text-muted-foreground">Check In Date</label>
									<div className="relative">
										<Input type="date" defaultValue={selectedRoomDetails.guestCheckInDate} className="h-10 rounded-none pr-8" readOnly />
										<CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
									</div>
								</div>

								<div className="space-y-1">
									<label className="text-xs text-muted-foreground">Check Out Date</label>
									<div className="relative">
										<Input type="date" defaultValue={checkOutDate} className="h-10 rounded-none pr-8" />
										<CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
									</div>
								</div>
							</div>

							<div className="space-y-1.5">
								<div className="flex items-center justify-between bg-warning-2 px-3 py-2">
									<span className="font-medium text-warning-9">Amount Due</span>
									<span className="font-semibold text-warning-9">{selectedRoomDetails.amountDue}</span>
								</div>
								<div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
									<span className="font-medium">Total Amount</span>
									<span className="font-semibold">{selectedRoomDetails.totalAmount}</span>
								</div>
							</div>

							<div className="flex items-center justify-end gap-2 pt-2">
								<Button
									type="button"
									variant="outline"
									className="h-10 min-w-27 rounded-none"
									onClick={() => handleModalOpenChange(false)}
								>
									Cancel
								</Button>
								<Button
									type="button"
									className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
									onClick={handleCheckOutClick}
								>
									Check Out Guest
								</Button>
							</div>
						</div>
					)}
				</div>
			</DialogContent>
		</Dialog>
	)
}
