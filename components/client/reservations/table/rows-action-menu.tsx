"use client"

import { CalendarClock, Eye, LogIn, LogOut, SquareX } from "lucide-react"

import TableActionDropdown from "@/components/common/table-action-dropdown"
import { Reservation } from "@/schema/client/reservation/reservation.schema"

export type RoomReservationAction =
  | "details"
  | "check-in"
  | "check-out"
  | "extend-stay"
  | "cancel-reservation"

type RoomReservationRowActionsMenuProps = {
  reservation: Reservation
  onActionSelect: (
    action: RoomReservationAction,
    reservation: Reservation
  ) => void
}

export function ReservationRowActionsMenu({
  reservation,
  onActionSelect,
}: RoomReservationRowActionsMenuProps) {
  return (
    <TableActionDropdown
      ariaLabel={`Open actions for reservation ${reservation.id}`}
      items={[
        {
          label: "View Details",
          icon: Eye,
          onSelect: () => onActionSelect("details", reservation),
        },
        {
          label: "Check In",
          icon: LogIn,
          onSelect: () => onActionSelect("check-in", reservation),
        },
        {
          label: "Check Out",
          icon: LogOut,
          onSelect: () => onActionSelect("check-out", reservation),
        },
        {
          label: "Extend Stay",
          icon: CalendarClock,
          onSelect: () => onActionSelect("extend-stay", reservation),
        },
        {
          label: "Cancel Reservation",
          icon: SquareX,
          destructive: true,
          onSelect: () =>
            onActionSelect("cancel-reservation", reservation),
        },
      ]}
    />
  )
}