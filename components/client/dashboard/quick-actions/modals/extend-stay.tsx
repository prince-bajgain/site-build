"use client"

import { useEffect, useId, useMemo, useState } from "react"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { showAppToast } from "@/components/common/toaster"
import { useBookingTable } from "@/hooks/client/dashboard/useBookingTable"
import { extendBookingStay } from "@/services/client/dashboard/extend-stay.api"
import { getRooms } from "@/services/client/website-builder/rooms/room.api"

import { QuickActionModalShell } from "../quick-action-modal-shell"
import {
  ExtendStayForm,
} from "../sub-modals/extend-stay/extend-stay-form"

type ExtendStayModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialBookingId?: string | null
}

export function ExtendStayModal({ open, onOpenChange, initialBookingId }: ExtendStayModalProps) {
  const [selectedBookingId, setSelectedBookingId] = useState("")
  const roomSelectId = useId()
  const queryClient = useQueryClient()
  const { rows, isLoading: isLoadingBookings } = useBookingTable({
    enabled: open,
    statuses: ["checked_in"],
  })

  const { isLoading: isLoadingRooms } = useQuery({
    queryKey: ["client", "dashboard", "rooms"],
    queryFn: getRooms,
    enabled: open,
  })

  const isLoading = isLoadingBookings || isLoadingRooms

  useEffect(() => {
    if (!open) {
      setSelectedBookingId("")
      return
    }

    if (initialBookingId) {
      setSelectedBookingId(initialBookingId)
    }
  }, [initialBookingId, open])

  const roomOptions = useMemo(
    () =>
      rows.map((booking) => ({
        value: booking.id,
        label: `Room - ${booking.roomNo} · ${booking.guestName}`,
      })),
    [rows]
  )

  const selectedBooking = rows.find((booking) => booking.id === selectedBookingId) ?? null

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedBookingId("")
    }

    onOpenChange(nextOpen)
  }

  const extendStayMutation = useMutation({
    mutationFn: async (newCheckOutDate: string) => {
      if (!selectedBooking) {
        throw new Error("Select a booking before extending the stay.")
      }

      return extendBookingStay(selectedBooking.id, {
        new_check_out_date: newCheckOutDate,
      })
    },
    onSuccess: async (response) => {
      await queryClient.invalidateQueries({ queryKey: ["client", "dashboard", "bookings"] })

      showAppToast({
        title: "Extend Stay",
        subtitle: response.message || "Stay extended successfully",
      })

      handleModalOpenChange(false)
    },
    onError: () => {
      showAppToast({
        title: "Extend Stay",
        subtitle: "Failed to extend stay",
      })
    },
  })

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Extend Stay"
      description="Select a booking and extend the stay."
      selectLabel="Select Booking"
      selectedRoom={selectedBookingId}
      onSelectedRoomChange={setSelectedBookingId}
      roomOptions={roomOptions}
      roomSelectId={roomSelectId}
      selectPlaceholder={isLoading ? "Loading bookings..." : "Choose booking"}
    >
      {selectedBooking ? (
        <ExtendStayForm
          booking={selectedBooking}
          isSaving={extendStayMutation.isPending}
          onCancel={() => handleModalOpenChange(false)}
          onSubmit={async (newCheckOutDate) => {
            await extendStayMutation.mutateAsync(newCheckOutDate)
          }}
        />
      ) : (
        <div className="rounded-none border border-dashed border-border/60 p-4 text-sm text-muted-foreground">
          Select a booking to extend its stay.
        </div>
      )}
    </QuickActionModalShell>
  )
}
