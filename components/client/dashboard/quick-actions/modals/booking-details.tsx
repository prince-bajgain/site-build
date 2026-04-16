"use client"

import { ClientBookingStatusBadge } from "@/components/common/status"
import { Badge } from "@/components/ui/badge"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import type { BookingRow } from "@/lib/client/dashboard.data"

type BookingDetailsModalProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	booking: BookingRow | null
}

function formatAmount(value: string) {
	return value
}

function getBookingDetails(booking: BookingRow | null) {
	if (!booking) {
		return null
	}

	return [
		{ label: "Guest ID", value: booking.guestId },
		{ label: "Room", value: booking.roomNo },
		{ label: "Check In Date", value: booking.checkIn },
		{ label: "Check Out Date", value: booking.checkOut },
		{ label: "Room Charges", value: formatAmount(booking.amount) },
		{ label: "Status", value: booking.status },
	]
}

export function BookingDetailsModal({ open, onOpenChange, booking }: BookingDetailsModalProps) {
	const details = getBookingDetails(booking)

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton
				className="max-h-[90vh] max-w-[calc(100%-1.5rem)] gap-4 overflow-y-auto rounded-none p-4 sm:max-w-3xl sm:p-6"
			>
				<DialogHeader className="gap-1">
					<DialogTitle className="text-2xl font-semibold text-foreground">Booking Details</DialogTitle>
					<DialogDescription className="sr-only">
						Detailed booking information for the selected room booking row.
					</DialogDescription>
				</DialogHeader>

				{booking ? (
					<div className="space-y-4">
						<section className="rounded-none border border-border/40 bg-background p-4 shadow-sm sm:p-5">
							<div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/30 pb-4">
								<div>
									<h3 className="text-xl font-semibold text-foreground">{booking.guestName}</h3>
									<p className="text-sm text-muted-foreground">{booking.guestId}</p>
								</div>
								<ClientBookingStatusBadge status={booking.status} />
							</div>

							<dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
								{details?.map((detail) => (
									<div key={detail.label} className="space-y-1">
										<dt className="text-sm text-neutral-7">{detail.label}</dt>
										<dd className="text-lg font-medium text-foreground">
											{detail.label === "Status" ? (
												<Badge className="rounded-none bg-primary-6 px-2 py-1 text-xs font-medium text-white">
													{detail.value}
												</Badge>
											) : (
												detail.value
											)}
										</dd>
									</div>
								))}
								<div className="space-y-1">
									<dt className="text-sm text-neutral-7">Guests</dt>
									<dd className="text-lg font-medium text-foreground">2</dd>
								</div>
								<div className="space-y-1">
									<dt className="text-sm text-neutral-7">Floor</dt>
									<dd className="text-lg font-medium text-foreground">1</dd>
								</div>
								<div className="space-y-1 sm:col-span-2 lg:col-span-1">
									<dt className="text-sm text-neutral-7">Special Requests</dt>
									<dd className="text-sm leading-6 text-foreground">
										Do Not Disturb - housekeeping only on request
									</dd>
								</div>
							</dl>
						</section>

						<div className="space-y-2">
							<div className="flex items-center justify-between rounded-none bg-warning-2 px-5 py-4 text-lg font-medium text-warning-9">
								<span>Amount Left To Pay</span>
								<span>{formatAmount(booking.amount)}</span>
							</div>
							<div className="flex items-center justify-between rounded-none bg-primary-6 px-5 py-4 text-lg font-medium text-white">
								<span>Total Amount</span>
								<span>{formatAmount(booking.amount)}</span>
							</div>
						</div>
					</div>
				) : null}
			</DialogContent>
		</Dialog>
	)
}
