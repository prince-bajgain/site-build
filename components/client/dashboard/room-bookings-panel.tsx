import {
  Check,
  LogIn,
  LogOut,
  MoreVertical,
  Search,
  SlidersHorizontal,
  SquareX,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { BookingRow, BookingStatus } from "@/lib/client/dashboard.data"
import { cn } from "@/lib/utils"

type RoomBookingsPanelProps = {
  rows: BookingRow[]
}

function statusConfig(status: BookingStatus) {
  switch (status) {
    case "booked":
      return {
        label: "Booked",
        icon: Check,
        className: "border-primary-2 bg-primary-1 text-primary-6",
      }
    case "checked-out":
      return {
        label: "Checked Out",
        icon: LogOut,
        className: "border-warning-3 bg-warning-1 text-warning-8",
      }
    case "checked-in":
      return {
        label: "Checked In",
        icon: LogIn,
        className: "border-success-3 bg-success-1 text-success-9",
      }
    case "canceled":
      return {
        label: "Cancel Reservation",
        icon: SquareX,
        className: "border-danger-3 bg-danger-1 text-danger-8",
      }
  }
}

export function RoomBookingsPanel({ rows }: RoomBookingsPanelProps) {
  return (
    <Card className="flex min-h-0 flex-1 gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
      <CardHeader className="border-b border-border/40 py-3">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-xl font-semibold text-foreground">Room Bookings</CardTitle>
            <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
              10 New Bookings
            </Badge>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1 sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search Room by Guest ID"
                className="h-9 rounded-none border-border/40 bg-card pl-9 text-sm"
              />
            </div>

            <Button className="h-9 rounded-none px-4 text-sm font-medium">
              <SlidersHorizontal className="size-4" />
              Filter by
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="min-h-0 flex-1 overflow-hidden px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-border/40 hover:bg-transparent">
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Guest ID</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Guest Name</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Room No</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check In</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check Out</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Amount</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Status</TableHead>
              <TableHead className="px-4 py-2 text-right text-xs text-neutral-7">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.map((row) => {
              const status = statusConfig(row.status)
              const StatusIcon = status.icon

              return (
                <TableRow key={row.id} className="border-border/30">
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-9">{row.guestId}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-9">{row.guestName}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-semibold text-neutral-9">{row.roomNo}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-8">{row.checkIn}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-8">{row.checkOut}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-semibold text-neutral-9">{row.amount}</TableCell>
                  <TableCell className="px-4 py-2">
                    <Badge className={cn("h-6 rounded-none border px-2 text-xs font-medium", status.className)}>
                      <StatusIcon className="size-3.5" />
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-2 text-right">
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
                      <MoreVertical className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
