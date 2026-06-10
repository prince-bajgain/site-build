import { BedDouble, CalendarCheck, DollarSign, Eye, List, LucideIcon, UtensilsCrossed, Warehouse } from "lucide-react"
import { DashboardStatsResponse } from "@/services/client/analytics/analytics.api"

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

export function buildDashboardMetrics(data: DashboardStatsResponse): AnalyticsMetric[] {
  const safe = (val: number | null | undefined) => val ?? 0

  return [
    {
      id: "revenue",
      label: "Total Revenue",
      value: `Rs ${safe(data.total_revenue).toLocaleString()}`,
      icon: DollarSign,
      iconImageSrc: "/icons/dashboard/dollar.png",
      iconClassName: "text-success-9",
      iconContainerClassName: "bg-transparent",
    },
    {
      id: "bookings",
      label: "Total Bookings",
      value: String(safe(data.total_bookings)),
      icon: List,
      iconClassName: "text-warning-8",
      iconContainerClassName: "bg-warning-2",
    },
    {
      id: "total-rooms",
      label: "Total Rooms",
      value: String(safe(data.total_rooms)),
      icon: BedDouble,
      iconClassName: "text-primary-6",
      iconContainerClassName: "bg-primary-1",
    },
    {
      id: "booked-rooms",
      label: "Booked Rooms",
      value: String(safe(data.booked_rooms)),
      icon: CalendarCheck,
      iconClassName: "text-danger-7",
      iconContainerClassName: "bg-danger-1",
    },
    {
      id: "available-rooms",
      label: "Available Rooms",
      value: String(safe(data.available_rooms)),
      icon: Warehouse,
      iconClassName: "text-success-9",
      iconContainerClassName: "bg-success-1",
    },
    {
      id: "total-visits",
      label: "Total Visits",
      value: String(safe(data.total_visits)),
      icon: Eye,
      iconClassName: "text-primary-6",
      iconContainerClassName: "bg-primary-1",
    },
    {
      id: "menu-items",
      label: "Menu Items",
      value: String(safe(data.menu_items)),
      icon: UtensilsCrossed,
      iconClassName: "text-warning-8",
      iconContainerClassName: "bg-warning-2",
    },
    {
      id: "facilities-items",
      label: "Facilities",
      value: String(safe(data.facilities_items)),
      icon: Warehouse,
      iconClassName: "text-neutral-9",
      iconContainerClassName: "bg-neutral-2",
    },
  ]
}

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