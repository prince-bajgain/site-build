import { CalendarDays } from "lucide-react"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { CheckInRoomDetails } from "./check-in-room-summary"

type CheckInGuestFormProps = {
  room: CheckInRoomDetails
  isReservedGuest: boolean
  onCancel: () => void
}

export function CheckInGuestForm({ room, isReservedGuest, onCancel }: CheckInGuestFormProps) {
  const guestNameValue = isReservedGuest ? room.guestName ?? "Pramesh Katuwal" : ""
  const guestPhoneValue = isReservedGuest ? room.guestPhone ?? "9815364055" : ""
  const checkInDateValue = isReservedGuest ? room.guestCheckInDate ?? "" : ""
  const checkOutDateValue = isReservedGuest ? room.guestCheckOutDate ?? "" : ""
  const guestCountValue = isReservedGuest ? room.guestCount ?? "" : ""
  const specialNoteValue = isReservedGuest ? room.guestSpecialNote ?? "" : ""
  const amountPaidValue = isReservedGuest ? room.guestAmountPaid ?? "" : ""

  const handleCheckInClick = () => {
    onCancel()
    showAppToast({
      title: "Checked In",
      subtitle: "Guest Checked In Successfully",
    })
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <h3 className="text-base font-medium text-neutral-8">Guest Information</h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Full Name</label>
          <Input defaultValue={guestNameValue} placeholder="Enter full name" className="h-10 rounded-none" />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Guest Phone Number</label>
          <Input defaultValue={guestPhoneValue} placeholder="Enter phone number" className="h-10 rounded-none" />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Check In Date</label>
          <div className="relative">
            <Input type="date" defaultValue={checkInDateValue} className="h-10 rounded-none pr-8" />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Check Out Date</label>
          <div className="relative">
            <Input type="date" defaultValue={checkOutDateValue} className="h-10 rounded-none pr-8" />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Number of Guests</label>
          <Input defaultValue={guestCountValue} placeholder="Enter number" className="h-10 rounded-none" />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Special Note</label>
          <Input defaultValue={specialNoteValue} placeholder="Requests" className="h-10 rounded-none" />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Amount Paid</label>
        <Input defaultValue={amountPaidValue} placeholder="NPR" className="h-10 rounded-none" />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between bg-warning-2 px-3 py-2">
          <span className="font-medium text-warning-9">Amount Left To Pay</span>
          <span className="font-semibold text-warning-9">{room.amountLeftToPay}</span>
        </div>
        <div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
          <span className="font-medium">Total Amount</span>
          <span className="font-semibold">{room.totalAmount}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button type="button" variant="outline" className="h-10 min-w-27 rounded-none" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleCheckInClick}
        >
          Check In Guest
        </Button>
      </div>
    </div>
  )
}
