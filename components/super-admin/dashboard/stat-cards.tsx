"use client"

import { useDashboardStats } from "@/hooks/super-admin/dashboard/stats"
import { LucideIcon, TrendingUp, Users, UserCheck, UserX, DollarSign } from "lucide-react"

type Stat = {
  label: string
  value: string | number
  change: string
  icon?: LucideIcon
  iconBg?: string
  iconColor?: string
}

type StatCardsProps = {
  stats?: Stat[] // optional now
}

export function StatCards({ stats }: StatCardsProps) {
  const { data: dashboardStats } = useDashboardStats()

  const apiData = dashboardStats?.data
  console.log("apiData", apiData);


  // 🔥 Transform API → UI format
  const finalStats: Stat[] =
    stats ??
    (apiData
      ? [
        {
          label: "Revenue",
          value: `Rs ${apiData.total_revenue.toLocaleString()}`,
          change: "+0%",
          icon: DollarSign,
          iconBg: "bg-purple-100",
          iconColor: "text-purple-600",
        },
        {
          label: "Total Users",
          value: apiData.total_users,
          change: "+0%",
          icon: Users,
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
        },
        {
          label: "Active Users",
          value: apiData.active_users,
          change: "+0%",
          icon: UserCheck,
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
        },
        {
          label: "Expired Users",
          value: apiData.expired_users,
          change: "+0%",
          icon: UserX,
          iconBg: "bg-red-100",
          iconColor: "text-red-600",
        },
      ]
      : [])

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {finalStats.map((stat, index) => {
        const Icon = stat.icon ?? TrendingUp

        return (
          <div
            key={stat.label ?? index}
            className="bg-white rounded-sm border border-gray-100 p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-sm ${stat.iconBg ?? "bg-gray-100"}`}
              >
                <Icon className={`h-4 w-4 ${stat.iconColor ?? "text-gray-500"}`} />
              </div>
              <span className="text-sm text-gray-500 font-medium">
                {stat.label}
              </span>
            </div>

            <div>
              <p className="text-2xl font-bold text-[#101828]">
                {stat.value}
              </p>
              <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                <span>{stat.change}</span>
                <span className="text-gray-400">↑ From Yesterday</span>
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}