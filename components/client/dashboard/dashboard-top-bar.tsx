import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"

import { DateFilterDropdown } from "../../common/date-filter-dropdown"

type DashboardTopBarProps = {
  userName?: string
}

export function DashboardTopBar({ userName = "Pramesh Katuwal" }: DashboardTopBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">Good Morning, {userName}</h1>

      <div className="flex items-center gap-2">
        <DateFilterDropdown />

        <Button className="h-9 shrink-0 rounded-none px-4 text-sm font-medium">
          <Download className="size-4" />
          Export
        </Button>
      </div>
    </div>
  )
}
