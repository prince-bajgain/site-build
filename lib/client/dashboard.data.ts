import type { LucideIcon } from "lucide-react"
import {
  BedDouble,
  CalendarClock,
  DollarSign,
  Eye,
  LogIn,
  LogOut,
  Plus,
  SquareX,
  UtensilsCrossed,
} from "lucide-react"

export type DashboardMetric = {
  id: string
  label: string
  value: string
  change?: string
  icon: LucideIcon
  iconImageSrc?: string
  iconClassName: string
  iconContainerClassName: string
}

export type QuickAction = {
  id: string
  label: string
  icon: LucideIcon
}

export type BookingStatus = "pending" | "booked" | "checked-out" | "checked-in" | "canceled"

export type BookingRow = {
  id: string
  guestId: string
  guestName: string
  roomNo: string
  checkIn: string
  checkOut: string
  amount: string
  status: BookingStatus
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: "Rs 12,000",
    change: "+20%",
    icon: DollarSign,
    iconImageSrc: "/icons/dashboard/dollar.png",
    iconClassName: "text-success-9",
    iconContainerClassName: "bg-transparent",
  },
  {
    id: "bookings",
    label: "Total Bookings",
    value: "1200",
    change: "+6%",
    icon: CalendarClock,
    iconClassName: "text-warning-8",
    iconContainerClassName: "bg-warning-2",
  },
  {
    id: "checked-in",
    label: "Total Guest Checked In",
    value: "200",
    change: "+6%",
    icon: BedDouble,
    iconClassName: "text-neutral-8",
    iconContainerClassName: "bg-neutral-3",
  },
  {
    id: "page-views",
    label: "Total Page Views",
    value: "1000",
    change: "+12%",
    icon: Eye,
    iconClassName: "text-primary-6",
    iconContainerClassName: "bg-primary-1",
  },
]

export const quickActions: QuickAction[] = [
  { id: "check-in", label: "Check In", icon: LogIn },
  { id: "check-out", label: "Check Out", icon: LogOut },
  { id: "extend-stay", label: "Extend Stay", icon: CalendarClock },
  { id: "cancel-reservation", label: "Cancel Reservation", icon: SquareX },
  { id: "add-room", label: "Add Room", icon: Plus },
  { id: "room-service", label: "Room Service", icon: UtensilsCrossed },
]

export const roomBookingRows: BookingRow[] = [
  {
    id: "1",
    guestId: "Guest ID",
    guestName: "Guest Name",
    roomNo: "Room - XXX",
    checkIn: "YYYY-MM-DD",
    checkOut: "YYYY-MM-DD",
    amount: "Rs XXXX",
    status: "booked",
  },
  {
    id: "2",
    guestId: "Guest ID",
    guestName: "Guest Name",
    roomNo: "Room - XXX",
    checkIn: "YYYY-MM-DD",
    checkOut: "YYYY-MM-DD",
    amount: "Rs XXXX",
    status: "checked-out",
  },
  {
    id: "3",
    guestId: "Guest ID",
    guestName: "Guest Name",
    roomNo: "Room - XXX",
    checkIn: "YYYY-MM-DD",
    checkOut: "YYYY-MM-DD",
    amount: "Rs XXXX",
    status: "checked-in",
  },
  {
    id: "4",
    guestId: "Guest ID",
    guestName: "Guest Name",
    roomNo: "Room - XXX",
    checkIn: "YYYY-MM-DD",
    checkOut: "YYYY-MM-DD",
    amount: "Rs XXXX",
    status: "canceled",
  },
  {
    id: "5",
    guestId: "Guest ID",
    guestName: "Guest Name",
    roomNo: "Room - XXX",
    checkIn: "YYYY-MM-DD",
    checkOut: "YYYY-MM-DD",
    amount: "Rs XXXX",
    status: "booked",
  },
]
