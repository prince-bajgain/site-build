import type { LucideIcon } from "lucide-react"
import {
  ChefHat,
  Star,
  CircleDot,
} from "lucide-react"

export type RestroMetric = {
  id: string
  label: string
  value: string
  icon: LucideIcon
  iconClassName: string
  iconContainerClassName: string
}

export type MenuRow = {
  id: string
  dishName: string
  price: string
  types: string
  available: boolean
  category?: string
}

export const menuMetrics: RestroMetric[] = [
  {
    id: "total-dishes",
    label: "Total Dishes",
    value: "1200",
    icon: ChefHat,
    iconClassName: "text-white",
    iconContainerClassName: "bg-[#4c1d4a]",
  },
  {
    id: "top-ordered",
    label: "Top Ordered Dish",
    value: "1200",
    icon: Star,
    iconClassName: "text-white",
    iconContainerClassName: "bg-[#ff9500]",
  },
  {
    id: "total-veg",
    label: "Total Veg Dish",
    value: "1200",
    icon: CircleDot,
    iconClassName: "text-white",
    iconContainerClassName: "bg-[#28a745]",
  },
  {
    id: "total-non-veg",
    label: "Total Non-Veg Dish",
    value: "1200",
    icon: CircleDot,
    iconClassName: "text-white",
    iconContainerClassName: "bg-[#dc3545]",
  },
]

export const menuRows: MenuRow[] = [
  {
    id: "1",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
  {
    id: "2",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
  {
    id: "3",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
  {
    id: "4",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
  {
    id: "5",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
  {
    id: "6",
    dishName: "Dish Name",
    price: "Rs XXX",
    types: "Badge",
    available: true,
  },
]
