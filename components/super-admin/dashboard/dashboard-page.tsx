"use client"

import { useState, useEffect } from "react"
import { StatCards } from "@/components/super-admin/dashboard/stat-cards"
import { AreaChartSection, BarChartSection } from "@/components/super-admin/dashboard/super-admin-chart-section"
import { stats, newClientsData, revenueTrendData } from "@/lib/super-admin/dashboard.data"
import { DashboardSchema } from "@/schema/super-admin/dashboard.schema"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CreatePasswordModal } from "@/components/super-admin/staff/create-password-modal"
import DateRangePage from "../super-admin-date-range"

export default function DashboardPage() {
    // const [dateRange, setDateRange] = useState("today")
    const [showCreatePassword, setShowCreatePassword] = useState(false)

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search)
            if (params.get("createPassword") === "true") {
                setShowCreatePassword(true)
            }
        }
    }, [])

    const validatedData = DashboardSchema.parse({
        stats,
        newClientsData,
        revenueTrendData,
    })

    return (
        <div className="flex-1 overflow-y-auto  space-y-6 bg-gray-50/50">
            <CreatePasswordModal open={showCreatePassword} setOpen={setShowCreatePassword} />


            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-[22px] font-bold text-neutral-11">Good Morning, Parvesh</h1>
                </div>
                <div className="flex items-center px-2 gap-2 rounded-md ">
                    <DateRangePage />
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
                    <Button className="h-9 px-3 text-sm bg-secondary-4 text-white rounded-sm border-0 shadow-none flex items-center gap-2">
                        <Download className="size-4" />
                        Export
                    </Button>
                </div>
            </div>

            <StatCards stats={validatedData.stats} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <AreaChartSection data={validatedData.newClientsData} />
                <BarChartSection data={validatedData.revenueTrendData} />
            </div>
        </div>
    )
}
