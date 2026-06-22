"use client"

import { useMemo, useState } from "react"

import { Search } from "lucide-react"

import { ClientReservationStatusBadge } from "@/components/common/status"
import { Badge } from "@/components/ui/badge"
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
import type { ClientDashboardBooking } from "@/types/client/dashboard/booking-table.types"
import { ReservationRowActionsMenu } from "./table/rows-action-menu"
import { ReservationsFilterPanel } from "./table/filter-panel"
import { CheckInModal } from "./quick-actions/modals/check-in"
import { CheckOutModal } from "./quick-actions/modals/check-out"
import { ExtendStayModal } from "./quick-actions/modals/extend-stay"
import { CancelReservationModal } from "./quick-actions/modals/cancel-reservation"
import { Reservation } from "@/schema/client/reservation/reservation.schema"
import { ReservationDetailsModal } from "./quick-actions/modals/reservation-details"

export type RoomBookingAction =
  | "details"
  | "check-in"
  | "check-out"
  | "extend-stay"
  | "cancel-reservation"

type RoomReservationsPanelProps = {
  rows: Reservation[],
  allRows: Reservation[],
  isLoading?: boolean,
  rooms: any,
  onFilterChange?: (filters: Record<string, string>) => void
}

const getRoomId = (booking: ClientDashboardBooking) => {
  if (typeof booking.room === "object" && booking.room !== null) {
    return booking.room.id
  }

  return booking.room
}

export function ReservationsPanel({ rows, allRows, isLoading, onFilterChange }: RoomReservationsPanelProps) {
  const [selectedExtendReservationId, setSelectedExtendReservationId] = useState<number | null>(null)
  const [selectedCheckOutReservationId, setSelectedCheckOutReservationId] = useState<number | null>(null)
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)
  const [isReservationDetailsOpen, setIsReservationDetailsOpen] = useState(false)
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false)
  const [isCheckOutModalOpen, setIsCheckOutModalOpen] = useState(false)
  const [isExtendStayModalOpen, setIsExtendStayModalOpen] = useState(false)
  const [isCancelReservationModalOpen, setIsCancelReservationModalOpen] = useState(false)



  const roomOptions = useMemo(
    () =>
      [
        ...new Map(
          allRows.map((row) => [
            row.room.id,
            {
              id: row.room.id,
              roomNo: row.room.room_number,
            },
          ])
        ).values(),
      ],
    [allRows]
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
              <CardTitle className="text-xl font-semibold text-foreground">Reservations</CardTitle>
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

  const openReservationDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation)
    setIsReservationDetailsOpen(true)
  }

  const closeReservationDetails = (open: boolean) => {
    setIsReservationDetailsOpen(open)

    if (!open) {
      setSelectedReservation(null)
    }
  }

  const handleRowActionSelect = (action: RoomBookingAction, reservation: Reservation) => {
    if (action === "details") {
      openReservationDetails(reservation)
      return
    }

    if (action === "check-in") {
      setIsCheckInModalOpen(true)
      return
    }

    if (action === "check-out") {
      setSelectedCheckOutReservationId(reservation.id)
      setIsCheckOutModalOpen(true)
      return
    }

    if (action === "extend-stay") {
      setSelectedExtendReservationId(reservation.id)
      setIsExtendStayModalOpen(true)
      return
    }

    if (action === "cancel-reservation") {
      setIsCancelReservationModalOpen(true)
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
            <CardTitle className="text-xl font-semibold text-foreground">Reservations</CardTitle>
            <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
              {rows.length} {rows.length === 1 ? "Reservations" : "Reservations"}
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

            <ReservationsFilterPanel
              className="rounded-none"
              roomOptions={roomOptions}
              statusOptions={statusOptions}
              onApply={(filters) => {
                const params: Record<string, string> = {}

                console.log("Filters received in panel", filters)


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
            <TableRow className="border-border/40 hover:bg-transparent">
              <TableHead className="pl-6 pr-4 py-2 text-xs text-neutral-7">Guest ID</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Guest Name</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Room No</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check In</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Check Out</TableHead>
              <TableHead className="px-4 py-2 text-xs text-neutral-7">Amount</TableHead>
              <TableHead className="w-42.5 px-4 py-2 text-xs text-neutral-7">Status</TableHead>
              <TableHead className="w-16 pl-4 pr-6 py-2 text-right text-xs text-neutral-7">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rows.map((row) => {
              return (
                <TableRow
                  key={row.id}
                  className="cursor-pointer border-border/30 transition-colors hover:bg-muted/40 focus-visible:bg-muted/40"
                  tabIndex={0}
                  onClick={(event) => {
                    if (isInteractiveTarget(event.target)) {
                      return
                    }

                    openReservationDetails(row)
                  }}
                  onKeyDown={(event) => {
                    if (isInteractiveTarget(event.target)) {
                      return
                    }

                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      openReservationDetails(row)
                    }
                  }}
                >
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.booking.full_name}</TableCell>
                  <TableCell>{row.room.room_number}</TableCell>
                  <TableCell>{row.check_in}</TableCell>
                  <TableCell>{row.check_out}</TableCell>
                  <TableCell>{row.total_amount}</TableCell>
                  <TableCell>
                    <ClientReservationStatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="w-16 pl-4 pr-6 py-2 text-right">
                    <ReservationRowActionsMenu
                      reservation={row}
                      onActionSelect={handleRowActionSelect}
                    />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>

      <ReservationDetailsModal
        open={isReservationDetailsOpen}
        onOpenChange={closeReservationDetails}
        reservation={selectedReservation}
      />
      <CheckInModal open={isCheckInModalOpen} onOpenChange={setIsCheckInModalOpen} />
      <CheckOutModal
        open={isCheckOutModalOpen}
        allRows = {allRows}
        onOpenChange={(nextOpen) => {
          setIsCheckOutModalOpen(nextOpen)

          if (!nextOpen) {
            setSelectedCheckOutReservationId(null)
          }
        }}
      />
      <ExtendStayModal
        open={isExtendStayModalOpen}
        allRows={allRows}
        onOpenChange={(nextOpen) => {
          setIsExtendStayModalOpen(nextOpen)

          if (!nextOpen) {
            setSelectedExtendReservationId(null)
          }
        }}
      />
      <CancelReservationModal
        open={isCancelReservationModalOpen}
        onOpenChange={setIsCancelReservationModalOpen}
      />
    </Card>
  )
}
