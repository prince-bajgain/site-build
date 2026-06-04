import { CalendarDays } from "lucide-react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { CheckInRoomDetails } from "./check-in-room-summary"
import { checkInWalkBooking, checkInReservedBooking } from "@/services/client/dashboard/check-in.api"

type CheckInGuestFormProps = {
  room: CheckInRoomDetails
  isReservedGuest: boolean
  onCancel: () => void
}

export function CheckInGuestForm({ room, isReservedGuest, onCancel }: CheckInGuestFormProps) {
  const [formData, setFormData] = useState({
    fullName: isReservedGuest ? room.guestName ?? "Pramesh Katuwal" : "",
    phone: isReservedGuest ? room.guestPhone ?? "9815364055" : "",
    email:  isReservedGuest ? room.guestEmail ?? "pramesh.katuwal@example.com" : "",
    checkIn: isReservedGuest ? room.guestCheckInDate ?? "" : new Date().toISOString().split("T")[0],
    checkOut: isReservedGuest ? room.guestCheckOutDate ?? "" : "",
    guests: isReservedGuest ? room.guestCount ?? "" : "1",
    specialNote: isReservedGuest ? room.guestSpecialNote ?? "" : "",
    amountPaid: isReservedGuest ? room.guestAmountPaid ?? "" : "",
  })

  const queryClient = useQueryClient()

  const checkInMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        room: Number(room.value),
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        check_in: formData.checkIn,
        check_out: formData.checkOut,
        guests: formData.guests,
      }

      if (isReservedGuest && room.bookingId) {
        return checkInReservedBooking(payload, room.bookingId)
      }

      return checkInWalkBooking(payload)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["client", "dashboard", "bookings"] })
      onCancel()
      showAppToast({
        title: "Checked In",
        subtitle: "Guest Checked In Successfully",
      })
    },
    onError: (error: any) => {
      const msg = error?.response?.data?.check_out?.[0] || error?.message || "Failed to check in guest"
      showAppToast({
        title: "Check In Failed",
        subtitle: msg,
      })
    },
  })

  const handleCheckInClick = () => {
    checkInMutation.mutate()
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <h3 className="text-base font-medium text-neutral-8">Guest Information</h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Full Name</label>
          <Input 
            value={formData.fullName} 
            onChange={(e) => setFormData(p => ({ ...p, fullName: e.target.value }))}
            placeholder="Enter full name" 
            className="h-10 rounded-none" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Guest Phone Number</label>
          <Input 
            value={formData.phone} 
            onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
            placeholder="Enter phone number" 
            className="h-10 rounded-none" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Guest Email</label>
          <Input 
            value={formData.email} 
            onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
            placeholder="Enter email" 
            className="h-10 rounded-none" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Number of Guests</label>
          <Input 
            value={formData.guests} 
            onChange={(e) => setFormData(p => ({ ...p, guests: e.target.value }))}
            placeholder="Enter number" 
            className="h-10 rounded-none" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Check In Date</label>
          <div className="relative">
            <Input 
              type="date" 
              value={formData.checkIn} 
              onChange={(e) => setFormData(p => ({ ...p, checkIn: e.target.value }))}
              className="h-10 rounded-none pr-8" 
            />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Check Out Date</label>
          <div className="relative">
            <Input 
              type="date" 
              value={formData.checkOut} 
              onChange={(e) => setFormData(p => ({ ...p, checkOut: e.target.value }))}
              className="h-10 rounded-none pr-8" 
            />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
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
          disabled={checkInMutation.isPending}
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleCheckInClick}
        >
          {checkInMutation.isPending ? "Checking in..." : "Check In Guest"}
        </Button>
      </div>
    </div>
  )
}
