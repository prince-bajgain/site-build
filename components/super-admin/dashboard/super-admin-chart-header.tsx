import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import DateRangePage from "../super-admin-date-range"

type DateRangeValue = "today" | "week" | "month" | "year"

type ChartHeaderProps = {
    title: string
    onExport?: () => void
    dateRange: DateRangeValue
    onDateRangeChange: (value: DateRangeValue) => void
}

export function ChartHeader({ title, onExport, dateRange, onDateRangeChange }: ChartHeaderProps) {
    return (
        <div className="flex items-center justify-between mb-4">
            <h1 className="text-[22px] font-bold text-primary-6">{title}</h1>
            <div className="flex items-center gap-2">
                <DateRangePage value={dateRange} onChange={onDateRangeChange} />
                <Button
                    onClick={onExport}
                    className="h-9 px-3 text-sm bg-primary-6 hover:bg-primary-7 transition-colors duration-200 text-white rounded-sm border-0 shadow-none flex items-center gap-2 cursor-pointer"
                >
                    <Download className="size-4" />
                    Export
                </Button>
            </div>
        </div>
    )
}