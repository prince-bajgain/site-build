"use client"

import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from "recharts"
import { CustomTooltip } from "./super-admin-dashboard-tooltip"
import { ChartHeader } from "./super-admin-chart-header"
import { useClientGraph } from "@/hooks/super-admin/dashboard/client_graph"
import { useRevenueGraph } from "@/hooks/super-admin/dashboard/reveune_graph"

type ClientGraphItem = {
    date: string
    count: number
}

type RevenueGraphItem = {
    date: string
    total_revenue: number
}

const normalizeClientData = (data: ClientGraphItem[] = []) => {
    return data.map((item) => ({
        month: new Date(item.date).toLocaleDateString("en-US", {
            // If the data is for a week, show the day and month
            day: "numeric",
            month: "short",
            year: "numeric",
        }),
        value: item.count,
    }))
}

const normalizeRevenueData = (data: RevenueGraphItem[] = []) => {
    return data.map((item) => ({
        month: new Date(item.date).toLocaleDateString("en-US", {
            // If the data is for a week, show the day and month
            day: "numeric",
            month: "short",
            year: "numeric",
        }),
        value: item.total_revenue,
    }))
}

//Client_Graph
export function AreaChartSection({ data }: { data?: any[] } = {}) {

    const { data: clientGraph } = useClientGraph("week")
    console.log("clientGraph", clientGraph);

    const rawData: ClientGraphItem[] = clientGraph ?? []
    const chartData = normalizeClientData(rawData)

    return (
        <div className="bg-white rounded-sm border border-gray-100 p-5">
            <ChartHeader title="New Clients" />
            <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="clientGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#18349B" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#18349B" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: "#491A53" }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: "#491A53" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={false} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#491A53"
                        strokeWidth={2}
                        fill="url(#clientGradient)"
                        dot={false}
                        activeDot={{ r: 5, fill: "#491A53", stroke: "#fff", strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}


//Revenue_Graph
export function BarChartSection({ data }: { data?: any[] } = {}) {
    const { data: revenueData } = useRevenueGraph("week")

    const rawData: RevenueGraphItem[] = revenueData ?? []
    const chartData = normalizeRevenueData(rawData)

    return (
        <div className="bg-white rounded-sm border border-gray-100 p-5">
            <ChartHeader title="Revenue Trend" />

            <ResponsiveContainer width="100%" height={220}>
                <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                    barSize={18}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#f0f0f0"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />

                    {/* 🔥 Better hover background */}
                    <Tooltip
                        content={<CustomTooltip />}
                        cursor={{
                            fill: "rgba(73, 26, 83, 0.08)", // soft full-row hover
                            radius: 6,
                        }}
                    />

                    {/* 🔥 Active bar effect */}
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {chartData.map((_, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill="#491A53"
                                className="transition-all duration-200 hover:opacity-80"
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}