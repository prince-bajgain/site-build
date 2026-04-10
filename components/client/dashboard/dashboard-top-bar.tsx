import { Calendar, ChevronDown, Download } from "lucide-react"

import { Button } from "@/components/ui/button"

type DashboardTopBarProps = {
  userName?: string
}

export function DashboardTopBar({ userName = "Pramesh Katuwal" }: DashboardTopBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">Good Morning, {userName}</h1>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="h-9 min-w-0 flex-1 justify-between rounded-none border-border/40 bg-card px-3 text-sm text-muted-foreground sm:min-w-[112px] sm:flex-none"
        >
          <span className="flex items-center gap-2">
            <Calendar className="size-4" />
            Today
          </span>
          <ChevronDown className="size-4" />
        </Button>

        <Button className="h-9 shrink-0 rounded-none px-4 text-sm font-medium">
          <Download className="size-4" />
          Export
        </Button>
      </div>
    </div>
  )
}
