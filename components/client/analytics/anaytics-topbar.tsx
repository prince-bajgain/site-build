import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import DateRangePage from "@/components/super-admin/super-admin-date-range"

export function AnalyticsTopBar() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">Analytics</h1>

      <div className="flex items-center gap-2">
           <DateRangePage value={"month"} onChange={function (value: "month" | "week" | "today" | "year"): void {
          throw new Error("Function not implemented.")
        } } />
        <Button className="h-9 shrink-0 rounded-sm bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7">
          <Download className="size-4" />
          Export
        </Button>
      </div>
    </div>
  )
}
