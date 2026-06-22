import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { BookingRow } from "@/types/client/dashboard/booking-table.types"

type ExtendStayFormProps = {
	booking: BookingRow
	isSaving?: boolean
	onCancel: () => void
	onSubmit: (newCheckOutDate: string) => Promise<void> | void
}

export function ExtendStayForm({ booking, isSaving, onCancel, onSubmit }: ExtendStayFormProps) {
	const [newCheckOutDate, setNewCheckOutDate] = useState(booking.checkOut)

	const handleExtendClick = async () => {
		const trimmedDate = newCheckOutDate.trim()

		if (!trimmedDate) {
			return
		}

		await onSubmit(trimmedDate)
	}

	return (
		<div className="space-y-3 border-t border-border pt-2">
			<div className="space-y-2 border border-border/60 p-3">
				<h3 className="text-2xl font-semibold text-neutral-9">Extend Stay</h3>

				<div className="space-y-1">
					<label className="text-xs text-muted-foreground">New check out date</label>
					<Input
						type="date"
						value={newCheckOutDate}
						onChange={(event) => setNewCheckOutDate(event.target.value)}
						min={booking.checkOut}
						className="h-10 rounded-none"
					/>
				</div>
			</div>

			<div className="space-y-3 border border-border/60 p-3">
				<div>
					<p className="text-lg font-semibold text-neutral-9">{booking.guestName}</p>
					<p className="text-sm text-neutral-8">{booking.guestId}</p>
				</div>

				<div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
					<div>
						<p className="text-xs text-muted-foreground">Room</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.roomNo}</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Check In Date</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.checkIn}</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Current Check Out</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.checkOut}</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Guests</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.guestCount}</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Current Amount</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.amount}</p>
					</div>
					<div>
						<p className="text-xs text-muted-foreground">Status</p>
						<p className="mt-1 text-sm font-semibold text-neutral-9">{booking.status}</p>
					</div>
				</div>
			</div>

			<div className="flex items-center justify-end gap-2 pt-2">
				<Button type="button" variant="outline" className="h-10 min-w-27 rounded-none" onClick={onCancel}>
					Cancel
				</Button>
				<Button
					type="button"
					disabled={isSaving}
					className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
					onClick={handleExtendClick}
				>
					{isSaving ? "Updating..." : "Extend Stay"}
				</Button>
			</div>
		</div>
	)
}
