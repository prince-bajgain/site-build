import { getDashboardStats } from "@/services/client/analytics/analytics.api";
import { useQuery } from "@tanstack/react-query";
import {
  Bed,
  Building,
  Calendar,
  DollarSign,
  DoorOpen,
  Eye,
  Utensils,
  Wrench,
} from "lucide-react";

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["stats"],
    queryFn: getDashboardStats,

    select: (stats) => [
      {
        id: "booked_rooms",
        label: "Booked Rooms",
        value: stats.booked_rooms.toString(),
        icon: Bed,
        iconClassName: "text-blue-500",
        iconContainerClassName: "bg-blue-100",
      },
      {
        id: "available_rooms",
        label: "Available Rooms",
        value: stats.available_rooms.toString(),
        icon: DoorOpen,
        iconClassName: "text-green-500",
        iconContainerClassName: "bg-green-100",
      },
      {
        id: "total_rooms",
        label: "Total Rooms",
        value: stats.total_rooms.toString(),
        icon: Building,
        iconClassName: "text-purple-500",
        iconContainerClassName: "bg-purple-100",
      },
      {
        id: "total_visits",
        label: "Total Visits",
        value: stats.total_visits.toString(),
        icon: Eye,
        iconClassName: "text-orange-500",
        iconContainerClassName: "bg-orange-100",
      },
      {
        id: "total_bookings",
        label: "Bookings",
        value: stats.total_bookings.toString(),
        icon: Calendar,
        iconClassName: "text-cyan-500",
        iconContainerClassName: "bg-cyan-100",
      },
      {
        id: "total_revenue",
        label: "Revenue",
        value: `$${stats.total_revenue}`,
        icon: DollarSign,
        iconClassName: "text-emerald-500",
        iconContainerClassName: "bg-emerald-100",
      },
      {
        id: "menu_items",
        label: "Menu Items",
        value: stats.menu_items.toString(),
        icon: Utensils,
        iconClassName: "text-yellow-500",
        iconContainerClassName: "bg-yellow-100",
      },
      {
        id: "facilities_items",
        label: "Facilities",
        value: stats.facilities_items.toString(),
        icon: Wrench,
        iconClassName: "text-red-500",
        iconContainerClassName: "bg-red-100",
      },
    ],
  });
};