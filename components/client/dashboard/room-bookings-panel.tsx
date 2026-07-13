"use client"

import { useEffect, useMemo, useState } from "react"

import { Search } from "lucide-react"

import { ClientBookingStatusBadge } from "@/components/common/status"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { BookingRow, ClientDashboardBooking } from "@/types/client/dashboard/booking-table.types"

import { RoomBookingsFilterPanel } from "./table/filter-panel"
import { BookingDetailsModal } from "./quick-actions/modals/booking-details"
import { CheckInModal } from "./quick-actions/modals/check-in"
import { CheckOutModal } from "./quick-actions/modals/check-out"
import { ExtendStayModal } from "./quick-actions/modals/extend-stay"
import { CancelReservationModal } from "./quick-actions/modals/cancel-reservation"
import { RoomApiItem } from "@/types/client/website-builder/room-payload.types"

type RoomBookingsPanelProps = {
  rows: BookingRow[],
  allRows: BookingRow[],
  isLoading?: boolean,
  rooms: RoomApiItem[],
  onFilterChange?: (filters: Record<string, string>) => void
}


export function RoomBookingsPanel({ rooms, rows, allRows, isLoading, onFilterChange }: RoomBookingsPanelProps) {
  const [selectedExtendBookingId, setSelectedExtendBookingId] = useState<string | null>(null)
  const [selectedCheckOutBookingId, setSelectedCheckOutBookingId] = useState<string | null>(null)
  const [selectedBooking, setSelectedBooking] = useState<BookingRow | null>(null)
  const [isBookingDetailsOpen, setIsBookingDetailsOpen] = useState(false)
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false)
  const [isCheckOutModalOpen, setIsCheckOutModalOpen] = useState(false)
  const [isExtendStayModalOpen, setIsExtendStayModalOpen] = useState(false)
  const [isCancelReservationModalOpen, setIsCancelReservationModalOpen] = useState(false)

  const roomOptions = useMemo(
    () =>
      [
        ...new Map(
          rooms.map((room: RoomApiItem) => [
            room.id,
            {
              id: room.id,
              roomNo: room.room_number,
              roomType: room.room_type || "no room",
            },
          ])
        ).values(),
      ],
    [rooms]
  );

  const statusOptions = useMemo(
    () => [...new Set(allRows.map(row => row.status))],
    [rows]
  );


  if (isLoading) {
    return (
      <Card className="flex min-h-0 flex-1 gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
        <CardHeader className="border-b border-border/40 py-3">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl font-semibold text-foreground">Room Bookings</CardTitle>
              <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
                Loading...
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
          <div className="space-y-2 p-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 bg-neutral-3 rounded animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const openBookingDetails = (booking: BookingRow) => {
    setSelectedBooking(booking)
    setIsBookingDetailsOpen(true)
  }

  const closeBookingDetails = (open: boolean) => {
    setIsBookingDetailsOpen(open)

    if (!open) {
      setSelectedBooking(null)
    }
  }


  const isInteractiveTarget = (target: EventTarget | null) => {
    const element = target as HTMLElement | null

    if (!element) {
      return false
    }

    return Boolean(
      element.closest(
        "button, a, input, select, textarea, [role='button'], [role='menuitem'], [data-row-action-trigger]"
      )
    )
  }

  return (
    <Card className="flex min-h-0 flex-1 gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
      <CardHeader className="border-b border-border/40 py-3">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-xl font-semibold text-foreground">Room Bookings</CardTitle>
            <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
              {rows.length} {rows.length === 1 ? "Booking" : "Bookings"}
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

            <RoomBookingsFilterPanel
              className="rounded-none"
              roomOptions={roomOptions}
              statusOptions={statusOptions}
              onApply={(filters) => {
                const params: Record<string, string> = {}


                if (filters.rooms.length) {
                  params.room = filters.rooms[0]
                }

                if (filters.statuses.length) {
                  params.status = filters.statuses.join(",")
                }

                if (filters.checkInDate) {
                  params.check_in = filters.checkInDate
                }

                if (filters.checkOutDate) {
                  params.check_out = filters.checkOutDate
                }
                onFilterChange?.(params)
              }}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-border/40">
              <TableHead className="pl-6 pr-4 py-2 text-xs text-neutral-7">Guest ID</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Guest Name</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check In</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check Out</TableHead>
              <TableHead className="w-42.5 px-4 py-2 text-xs text-neutral-7">Status</TableHead>
              <TableHead className="w-42.5 px-4 py-2 text-xs text-neutral-7">Create Reservation</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.map((row) => {
              return (
                <TableRow
                  key={row.id}
                  className="cursor-pointer border-border/30 transition-colors"
                >
                  <TableCell className="pl-6 pr-4 py-2 text-xs font-medium text-neutral-9">{row.guestId}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-9">{row.full_name}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-8">{row.checkIn}</TableCell>
                  <TableCell className="px-4 py-2 text-xs font-medium text-neutral-8">{row.checkOut}</TableCell>
                  <TableCell className="w-42.5 px-4 py-2">
                    <ClientBookingStatusBadge status={row.status} />
                  </TableCell>
                  {row.status === "confirmed" ? <TableCell className="px-4 py-2">
                    <Button
                      size="sm"
                      className="h-8 rounded-none cursor-pointer bg-primary hover:primary/80"
                      onClick={(e) => {
                        e.stopPropagation();

                        setSelectedBooking(row);
                        setIsCheckInModalOpen(true);
                      }}
                    >
                      <LogIn className="mr-1 h-4 w-4" />
                      Check In
                    </Button>
                  </TableCell> : <TableCell className="px-4 py-2">
                    N/A
                  </TableCell>}
                  
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>

      {/* <BookingDetailsModal
        open={isBookingDetailsOpen}
        onOpenChange={closeBookingDetails}
        booking={selectedBooking}
      /> */}
      <CheckInModal
        open={isCheckInModalOpen}
        onOpenChange={setIsCheckInModalOpen}
        booking={selectedBooking}
        rooms={rooms}
      />
      <CheckOutModal
        open={isCheckOutModalOpen}
        onOpenChange={(nextOpen) => {
          setIsCheckOutModalOpen(nextOpen)

          if (!nextOpen) {
            setSelectedCheckOutBookingId(null)
          }
        }}
        initialBookingId={selectedCheckOutBookingId}
      />
      <ExtendStayModal
        open={isExtendStayModalOpen}
        onOpenChange={(nextOpen) => {
          setIsExtendStayModalOpen(nextOpen)

          if (!nextOpen) {
            setSelectedExtendBookingId(null)
          }
        }}
        initialBookingId={selectedExtendBookingId}
      />
      <CancelReservationModal
        open={isCancelReservationModalOpen}
        onOpenChange={setIsCancelReservationModalOpen}
      />
    </Card>
  )
}
