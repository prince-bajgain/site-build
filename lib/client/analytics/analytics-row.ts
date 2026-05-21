import { BedDouble, CalendarClock, Clock, DollarSign, Eye, List, LucideIcon, Users, X } from "lucide-react"

export const roomBookingRows: AnalyticsBookedRow[] = [
  {
    id: "1",
    roomSerial: "1",
    roomNo: "Room - XXX",
    totalTimesBooked: 20,
  },
  {
    id: "2",
    roomSerial: "2",
    roomNo: "Room - XXX",
    totalTimesBooked: 15,
  },
  {
    id: "3",
    roomSerial: "3",
    roomNo: "Room - XXX",
    totalTimesBooked: 20,
  },
    {
    id: "4",
    roomSerial: "4",
    roomNo: "Room - XXX",
    totalTimesBooked: 20,
  },
  {
    id: "   5",
    roomSerial: "5",
    roomNo: "Room - XXX",
    totalTimesBooked: 15,
  },
  {
    id: "6",
    roomSerial: "6",
    roomNo: "Room - XXX",
    totalTimesBooked: 20,
  },
]

export const dishBookingRows: AnalyticsDishRow[] = [
  {
    id: "1",
    dishSerial: "1",
    Dish: "Dish - XXX",
    totalTimesBooked: 20,
  },
  {
    id: "2",
    dishSerial: "2",
    Dish: "Dish - XXX",
    totalTimesBooked: 15,
  },
  {
    id: "3",
    dishSerial: "3",
    Dish: "Dish - XXX",
    totalTimesBooked: 20,
  },
    {
    id: "4",
    dishSerial: "4",
    Dish: "Dish - XXX",
    totalTimesBooked: 20,
  },
  {
    id: "5",
    dishSerial: "5",
    Dish: "Dish - XXX",
    totalTimesBooked: 15,
  },
  {
    id: "6",
    dishSerial: "6",
    Dish: "Dish - XXX",
    totalTimesBooked: 20,
  },
]


export const dashboardMetrics: AnalyticsMetric[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: "Rs 12,000",
    icon: DollarSign,
    iconImageSrc: "/icons/dashboard/dollar.png",
    iconClassName: "text-success-9",
    iconContainerClassName: "bg-transparent",
  },
  {
    id: "bookings",
    label: "Total Bookings",
    value: "1200",
    icon: List,
    iconClassName: "text-warning-8",
    iconContainerClassName: "bg-warning-2",
  },
  {
    id: "rooms",
    label: "Total Rooms",
    value: "200",
    icon: BedDouble,
    iconClassName: "text-primary-6",
    iconContainerClassName: "bg-primary-1",
  },
    {
    id: "cancel-reservation",
    label: "Cancel Reservation",
    value: "1000",
    icon: X,
    iconClassName: "text-neutral-3",
    iconContainerClassName: "bg-danger-7",
  },
   {
    id: "extend-stay",
    label: "Extend Stay",
    value: "500",
    icon: CalendarClock,
    iconClassName: "text-warning-8",
    iconContainerClassName: "bg-transparent",
  },
  {
    id: "page-views",
    label: "Total Page Views",
    value: "1000",
    icon: Eye,
    iconClassName: "text-primary-6",
    iconContainerClassName: "bg-primary-1",
  },
    {
    id: "unique-visitors",
    label: "Unique Visitors",
    value: "1000",
    icon: Users,
    iconClassName: "text-primary-6",
    iconContainerClassName: "bg-primary-1",
  },
  {
    id: "avg-duration",
    label: "Average Duration",
    value: "3m 10s",
    icon: Clock,
    iconClassName: "text-neutral-3",
    iconContainerClassName: "bg-warning-7",
  },
]

export type AnalyticsBookedRow = {
  id: string
  roomSerial: string
  roomNo: string
  totalTimesBooked: number
}

export type AnalyticsDishRow = {
  id: string
  dishSerial: string
  Dish: string
  totalTimesBooked: number
}

export type AnalyticsMetric = {
  id: string
  label: string
  value: string
  icon: LucideIcon
  iconImageSrc?: string
  iconClassName: string
  iconContainerClassName: string
}