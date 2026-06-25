"use client"

import { CalendarClock, Eye, LogIn, LogOut, SquareX } from "lucide-react"

import TableActionDropdown from "@/components/common/table-action-dropdown"
import type { BookingRow } from "@/types/client/dashboard/booking-table.types"

export type RoomBookingAction = "details" | "check-in" | "check-out" | "extend-stay" | "cancel-reservation"

type RoomBookingRowActionsMenuProps = {
  booking: BookingRow
  onActionSelect: (action: RoomBookingAction, booking: BookingRow) => void
}

export function RoomBookingRowActionsMenu({ booking, onActionSelect }: RoomBookingRowActionsMenuProps) {
  return (
    <TableActionDropdown
      ariaLabel={`Open actions for ${booking.full_name}`}
      items={[
        {
          label: "View Details",
          icon: Eye,
          onSelect: () => onActionSelect("details", booking),
        },
        {
          label: "Check In",
          icon: LogIn,
          onSelect: () => onActionSelect("check-in", booking),
        },
        {
          label: "Check Out",
          icon: LogOut,
          onSelect: () => onActionSelect("check-out", booking),
        },
        {
          label: "Extend Stay",
          icon: CalendarClock,
          onSelect: () => onActionSelect("extend-stay", booking),
        },
        {
          label: "Cancel Reservation",
          icon: SquareX,
          destructive: true,
          onSelect: () => onActionSelect("cancel-reservation", booking),
        },
      ]}
    />
  )
}