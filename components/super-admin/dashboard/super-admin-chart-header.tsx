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

export function ChartHeader({ title }: { title: string }) {
    const [dateRange, setDateRange] = useState("today")

    return (
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-[22px] font-bold text-[#101828]">Good Morning, Parvesh</h1>
                </div>
                <div className="flex items-center gap-2">
                    <Select value={dateRange} onValueChange={setDateRange}>
                        <SelectTrigger className="h-9 border border-gray-200 text-sm w-[120px] gap-1.5 px-3 rounded-lg">
                            <Calendar className="size-4 text-gray-400 shrink-0" />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="today">Today</SelectItem>
                            <SelectItem value="week">This Week</SelectItem>
                            <SelectItem value="month">This Month</SelectItem>
                            <SelectItem value="year">This Year</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button className="h-9 px-4 text-sm bg-[#18349B] hover:bg-[#122a7a] gap-2 rounded-lg">
                        <Download className="size-4" />
                        Export
                    </Button>
                </div>
            </div>
        </div>
    )
}