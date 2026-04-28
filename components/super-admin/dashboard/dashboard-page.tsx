"use client"

import { useState, useEffect } from "react"
import { StatCards } from "@/components/super-admin/dashboard/stat-cards"
import { AreaChartSection, BarChartSection } from "@/components/super-admin/dashboard/super-admin-chart-section"
import { DashboardSchema } from "@/schema/super-admin/dashboard.schema"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CreatePasswordModal } from "@/components/super-admin/staff/create-password-modal"
import DateRangePage from "../super-admin-date-range"
import { useAppSelector } from "@/store/hooks"
import WelcomeBackModal from "./welcome-back-modal"


export default function DashboardPage() {
    const [showCreatePassword, setShowCreatePassword] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);
    const user = useAppSelector((state) => state.auth.user);

    const hour = new Date().getHours();

    const greeting =
        hour < 12 ? "Good Morning" :
            hour < 18 ? "Good Afternoon" :
                "Good Evening";

    const adminName = user?.first_name || user?.username || "Admin";

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search)
            if (params.get("createPassword") === "true") {
                setShowCreatePassword(true)
            }
            // Show welcome modal on first visit (check sessionStorage)
            if (!sessionStorage.getItem("welcomed")) {
                setShowWelcome(true);
                sessionStorage.setItem("welcomed", "true");
            }
        }
    }, [])


    return (
        <div className="flex-1 overflow-y-auto  space-y-6 bg-gray-50/50">
            <CreatePasswordModal open={showCreatePassword} setOpen={setShowCreatePassword} />
            <WelcomeBackModal open={showWelcome} setOpen={setShowWelcome} userName={adminName} />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-[22px] font-bold text-neutral-11">
                        {greeting}, {adminName}
                    </h1>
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
                    <Button className="h-9 px-3 text-sm bg-primary-6 hover:bg-primary-7 transition-colors duration-200 text-white rounded-sm border-0 shadow-none flex items-center gap-2 cursor-pointer">
                        <Download className="size-4" />
                        Export
                    </Button>
                </div>
            </div>

            <StatCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <AreaChartSection />
                <BarChartSection />
            </div>
        </div>
    )
}
