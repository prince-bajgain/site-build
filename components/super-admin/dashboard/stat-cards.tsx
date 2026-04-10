import { LucideIcon, TrendingUp } from "lucide-react"

type Stat = {
  label: string
  value: string | number
  change: string
  icon?: LucideIcon
  iconBg?: string
  iconColor?: string
}

type StatCardsProps = {
  stats: Stat[]
}

export function StatCards({ stats }: StatCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon ?? TrendingUp

        return (
          <div
            key={stat.label ?? index}
            className="bg-white rounded-sm border border-gray-100 shadow-sm p-4 flex flex-col gap-3"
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
