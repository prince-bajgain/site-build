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
} from "recharts"
import { CustomTooltip } from "./super-admin-dashboard-tooltip"
import { ChartHeader } from "./super-admin-chart-header"
import { useClientGraph } from "@/hooks/super-admin/dashboard/client_graph"

type ApiItem = {
    date: string
    count: number
}


const normalizeData = (data: ApiItem[] = []) => {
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


export function AreaChartSection({ data }: { data: any[] }) {

    const { data: clientGraph } = useClientGraph("week")
    console.log("clientGraph", clientGraph);

    const rawData: ApiItem[] = clientGraph ?? []
    const chartData = normalizeData(rawData)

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

export function BarChartSection({ data }: { data: any[] }) {
    return (
        <div className="bg-white rounded-sm border border-gray-100  p-5">
            <ChartHeader title="Revenue Trend" />
            <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} barSize={18}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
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
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "#B19DB5" }} />
                    <Bar dataKey="value" fill="#491A53" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
