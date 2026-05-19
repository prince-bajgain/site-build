import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { AnalyticsMetric } from "@/lib/client/analytics/analytics-row"

type AnalyticsStatCardsProps = {
  metrics: AnalyticsMetric[]
}

export function AnalyticsStatCards({ metrics }: AnalyticsStatCardsProps) {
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
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
