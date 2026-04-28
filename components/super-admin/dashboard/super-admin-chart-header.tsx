import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import DateRangePage from "../super-admin-date-range"

export function ChartHeader({ title }: { title: string }) {
    const [dateRange, setDateRange] = useState("today")

    return (
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center justify-between mb-4">

                <h1 className="text-[22px] font-bold text-primary-6">
                    {title}
                </h1>
            </div>
            <div className="flex items-center gap-2">
                {/* <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="h-9 px-3 gap-2 text-sm border border-gray-200 rounded-sm shadow-none focus:ring-0">
                        <Calendar className="size-4 text-gray-400 shrink-0" />
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                        <SelectItem value="year">This Year</SelectItem>
                    </SelectContent>
                </Select> */}
                <DateRangePage />
                <Button className="h-9 px-3 text-sm bg-primary-6 hover:bg-primary-7 transition-colors duration-200 text-white rounded-sm border-0 shadow-none flex items-center gap-2 cursor-pointer">
                    <Download className="size-4" />
                    Export
                </Button>
            </div>
        </div>

    )
}
