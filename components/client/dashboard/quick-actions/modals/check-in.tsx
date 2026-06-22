"use client"

import { useId, useMemo, useState } from "react"

import { QuickActionModalShell } from "../quick-action-modal-shell"

import { CheckInGuestForm } from "../sub-modals/check-in/check-in-guest-form"
import { useQuery } from "@tanstack/react-query"
import { getRoomsbyParams } from "@/services/client/website-builder/rooms/room.api"
import { getRoomFacilityItems } from "@/services/client/website-builder/rooms/room-facility-item.api"
import { getPendingBookings } from "@/services/client/dashboard/check-in.api"
import {
  CheckInRoomSummary,
  type CheckInRoomDetails,
} from "../sub-modals/check-in/check-in-room-summary"

type checkInData = {
  booking: null,
  room: number,
  check_in: string,
  check_out: string,
  total_amount: number,
  paid_amount: number,
  discount: number,
  guests: number,
}

type CheckInModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const checkInTabs = [
  { id: "walk-in", label: "Walk In Guest" },
  { id: "reserved", label: "Reserved Room" },
] as const

type CheckInTab = (typeof checkInTabs)[number]["id"]

export function CheckInModal({ open, onOpenChange }: CheckInModalProps) {
  const [activeTab, setActiveTab] = useState<CheckInTab>("walk-in")
  const [selectedRoom, setSelectedRoom] = useState<string>("")
  const roomSelectId = useId()

  const { data: rooms = [], isLoading: isLoadingRooms } = useQuery({
    queryKey: ["client", "dashboard", "rooms"],
    queryFn: () => getRoomsbyParams(false),
    enabled: open,
  })

  const { data: facilityItems = [], isLoading: isLoadingFacilities } = useQuery({
    queryKey: ["client", "dashboard", "facility-items"],
    queryFn: getRoomFacilityItems,
    enabled: open,
  })

  const { data: bookings = [], isLoading: isLoadingBookings } = useQuery({
    queryKey: ["client", "dashboard", "pending-bookings"],
    queryFn: getPendingBookings,
    enabled: open && activeTab === "reserved",
  })

  const isReservedTab = activeTab === "reserved"
  const isLoading = isLoadingRooms || isLoadingFacilities || (isReservedTab && isLoadingBookings)

  const facilityMap = useMemo(() => {
    const map = new Map<number | string, string>()
    for (const item of facilityItems) {
      map.set(item.id, item.name)
      map.set(String(item.id), item.name)
    }
    return map
  }, [facilityItems])

  const walkInRoomOptions: CheckInRoomDetails[] = useMemo(() => {
    return rooms.map((room) => ({
      value: String(room.id),
      label: `Room - ${room.room_number}`,
      roomType: room.name ?? "Standard Room",
      floor: `Floor ${room.floor}`,
      nightlyRate: `Rs ${room.price}`,
      maxOccupancy: String(room.capacity),
      status: "Available",
      facilities: room.facilities?.map((f: any) => facilityMap.get(f) ?? facilityMap.get(String(f)) ?? String(f)) ?? [],
      totalAmount: `Rs ${room.price}`,
      amountLeftToPay: `Rs ${room.price}`,
    }))
  }, [rooms, facilityMap])

  const reservedRoomOptions: CheckInRoomDetails[] = useMemo(() => {
    return bookings.map((booking: any) => {
      const room = typeof booking.room === "object" ? booking.room : null
      const roomNumber = room?.room_number ?? String(booking.room)
      const roomName = room?.name ?? "Room"
      const roomPrice = room?.price ?? 0
      const roomCapacity = room?.capacity ?? 0
      const roomFloor = room?.floor ?? 0
      const roomFacilities = room?.facilities?.map(
        (f: any) => facilityMap.get(f) ?? facilityMap.get(String(f)) ?? String(f)
      ) ?? []

      return {
        value: String(room?.id ?? booking.room),
        label: `Room - ${roomNumber}`,
        roomType: roomName,
        floor: `Floor ${roomFloor}`,
        nightlyRate: `Rs ${roomPrice}`,
        maxOccupancy: String(roomCapacity),
        status: booking.status === "confirmed" ? "Confirmed" : "Pending",
        facilities: roomFacilities,
        totalAmount: `Rs ${booking.total_price}`,
        amountLeftToPay: `Rs ${booking.total_price}`,
        bookingId: String(booking.id),
        guestName: booking.full_name,
        guestEmail: booking.email,
        guestPhone: booking.phone,
        guestCheckInDate: booking.check_in,
        guestCheckOutDate: booking.check_out,
        guestCount: String(booking.guests),
        guestSpecialNote: booking.special_request ?? undefined,
        guestAmountPaid: `Rs ${booking.total_price}`,
      }
    })
  }, [bookings, facilityMap])

  const roomOptions = isReservedTab ? reservedRoomOptions : walkInRoomOptions
  const selectedRoomDetails = roomOptions.find((room) => room.value === selectedRoom)
  const hasSelectedRoom = Boolean(selectedRoomDetails)

  const selectRoomLabel = isReservedTab ? "Select Reserved Room" : "Select Available Room"

  const handleTabChange = (tabId: CheckInTab) => {
    setActiveTab(tabId)
    setSelectedRoom("")
  }

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setActiveTab("walk-in")
      setSelectedRoom("")
    }

    onOpenChange(nextOpen)
  }

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Check In"
      description="Choose a check-in type and select an available room."
      tabs={checkInTabs}
      activeTab={activeTab}
      onTabChange={(tabId) => handleTabChange(tabId as CheckInTab)}
      selectLabel={selectRoomLabel}
      selectedRoom={selectedRoom}
      onSelectedRoomChange={setSelectedRoom}
      roomOptions={roomOptions}
      roomSelectId={roomSelectId}
      selectPlaceholder={isLoading ? "Loading..." : "Option"}
    >
      {hasSelectedRoom && selectedRoomDetails && (
        <div className="space-y-3">
          <CheckInRoomSummary room={selectedRoomDetails} />
          <CheckInGuestForm
            key={`${activeTab}-${selectedRoom}`}
            room={selectedRoomDetails}
            isReservedGuest={isReservedTab}
            onCancel={() => handleModalOpenChange(false)}
          />
        </div>
      )}
    </QuickActionModalShell>
  )
}