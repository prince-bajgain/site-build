"use client"

import { ChartHeader } from "@/components/super-admin/dashboard/super-admin-chart-header"
import { CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AnalyticsDishRow, AnalyticsBookedRow } from "@/lib/client/analytics/analytics-row"

type AnalyticsPanelProps = {
  rows: AnalyticsBookedRow[]
}

type AnalyticsSecondProps = {
  rows: AnalyticsDishRow[]
}

export function BookingFirstSection({ rows }: AnalyticsPanelProps) {
    return (
        <div className="bg-white rounded-sm border border-gray-100 p-5">
            <ChartHeader title="Most Booked Rooms" dateRange={"month"} onDateRangeChange={function (value: "month" | "week" | "today" | "year"): void {
                throw new Error("Function not implemented.")
            } } />
                <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
                    <Table>
                    <TableHeader>
                        <TableRow className="border-border/40 hover:bg-transparent">
                        <TableHead className="pl-6 pr-4 py-2 text-xs text-neutral-7">S.N.</TableHead>
                        <TableHead className="px-4 py-2 text-xs text-neutral-7">Room No</TableHead>
                        <TableHead className="px-4 py-2 text-xs text-neutral-7">Total Times Booked</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {rows.map((row) => {
                        return (
                            <TableRow
                            key={row.id}
                            className="cursor-pointer border-border/30 transition-colors hover:bg-muted/40 focus-visible:bg-muted/40"
                            tabIndex={0}
                            >
                            <TableCell className="pl-6 pr-4 py-2 text-xs font-medium text-neutral-9">{row.roomSerial}</TableCell>
                            <TableCell className="px-4 py-2 text-xs font-medium text-neutral-9">{row.roomNo}</TableCell>
                            <TableCell className="px-4 py-2 text-xs font-semibold text-neutral-9">{row.totalTimesBooked}</TableCell>
                            </TableRow>
                        )
                        })}
                    </TableBody>
                    </Table>
            </CardContent>
        </div>
    )
}

export function DishSecondSection({ rows }: AnalyticsSecondProps) {
    return (
        <div className="bg-white rounded-sm border border-gray-100 p-5">
            <ChartHeader title="Most Booked Dishes" dateRange={"month"} onDateRangeChange={function (value: "month" | "week" | "today" | "year"): void {
                throw new Error("Function not implemented.")
            } } />
            <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
                <Table>
                <TableHeader>
                    <TableRow className="border-border/40 hover:bg-transparent">
                    <TableHead className="pl-6 pr-4 py-2 text-xs text-neutral-7">S.N.</TableHead>
                    <TableHead className="px-4 py-2 text-xs text-neutral-7">Dish</TableHead>
                    <TableHead className="px-4 py-2 text-xs text-neutral-7">Total Times Booked</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {rows.map((row) => {
                    return (
                        <TableRow
                        key={row.id}
                        className="cursor-pointer border-border/30 transition-colors hover:bg-muted/40 focus-visible:bg-muted/40"
                        tabIndex={0}
                        >
                        <TableCell className="pl-6 pr-4 py-2 text-xs font-medium text-neutral-9">{row.dishSerial}</TableCell>
                        <TableCell className="px-4 py-2 text-xs font-medium text-neutral-9">{row.Dish}</TableCell>
                        <TableCell className="px-4 py-2 text-xs font-semibold text-neutral-9">{row.totalTimesBooked}</TableCell>
                        </TableRow>
                    )
                    })}
                </TableBody>
                </Table>
            </CardContent>
            
        </div>
    )
}