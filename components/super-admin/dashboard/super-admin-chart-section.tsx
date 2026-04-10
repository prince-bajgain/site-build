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

export function AreaChartSection({ data }: { data: any[] }) {
    return (
        <div className="bg-white rounded-sm border border-gray-100 shadow-sm p-5">
            <ChartHeader title="New Clients" />
            <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="clientGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#18349B" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#18349B" stopOpacity={0} />
                        </linearGradient>
                    </defs>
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
                    <Tooltip content={<CustomTooltip />} cursor={false} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#18349B"
                        strokeWidth={2}
                        fill="url(#clientGradient)"
                        dot={false}
                        activeDot={{ r: 5, fill: "#18349B", stroke: "#fff", strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export function BarChartSection({ data }: { data: any[] }) {
    return (
        <div className="bg-white rounded-sm border border-gray-100 shadow-sm p-5">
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
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f3f6ff" }} />
                    <Bar dataKey="value" fill="#18349B" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
