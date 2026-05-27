"use client"

import { ArrowUp } from "lucide-react"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import type { DashboardMetric } from "@/lib/client/dashboard.data"
import { cn } from "@/lib/utils"

type KpiStatCardsProps = {
  metrics: DashboardMetric[]
  isLoading?: boolean
}

export function KpiStatCards({ metrics, isLoading }: KpiStatCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card
            key={i}
            className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
          >
            <CardContent className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-none bg-neutral-3 animate-pulse" />
                <div className="h-4 w-24 bg-neutral-3 rounded animate-pulse" />
              </div>
              <div>
                <div className="h-8 w-32 bg-neutral-3 rounded animate-pulse mb-2" />
                <div className="h-3 w-24 bg-neutral-3 rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon

        return (
          <Card
            key={metric.id}
            className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
          >
            <CardContent className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-none",
                    metric.iconImageSrc ? "bg-transparent" : metric.iconContainerClassName
                  )}
                >
                  {metric.iconImageSrc ? (
                    <Image src={metric.iconImageSrc} alt={metric.label} width={16} height={16} className="size-4" />
                  ) : (
                    <Icon className={cn("size-4", metric.iconClassName)} />
                  )}
                </span>
                <p className="text-sm font-medium text-neutral-9">{metric.label}</p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-foreground">{metric.value}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs">
                  <span className="font-semibold text-success-9">{metric.change}</span>
                  <ArrowUp className="size-3 text-success-9" />
                  <span className="text-neutral-7">From Yesterday</span>
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
