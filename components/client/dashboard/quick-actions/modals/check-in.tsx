"use client"

import { useId, useMemo, useState } from "react"

import { QuickActionModalShell } from "../quick-action-modal-shell"

import { CheckInGuestForm } from "../sub-modals/check-in/check-in-guest-form"
import { useQuery } from "@tanstack/react-query"
import { getRooms } from "@/services/client/website-builder/rooms/room.api"
import { getRoomFacilityItems } from "@/services/client/website-builder/rooms/room-facility-item.api"
import {
  CheckInRoomSummary,
  type CheckInRoomDetails,
} from "../sub-modals/check-in/check-in-room-summary"

type CheckInModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const checkInTabs = [
  { id: "walk-in", label: "Walk In Guest" },
  { id: "reserved", label: "Reserved Room" },
] as const

type CheckInTab = (typeof checkInTabs)[number]["id"]

const walkInRoomOptions: CheckInRoomDetails[] = [
  {
    value: "room-202",
    label: "Room - 202",
    roomType: "Standard Room",
    floor: "Floor 1",
    nightlyRate: "Rs 4,000",
    maxOccupancy: "3",
    status: "Available",
    facilities: [
      "Tea/Coffee Maker",
      "Hot Shower",
      "Air Conditioning",
      "Wardrobe",
      "Daily Housekeeping",
      "Free Wi-Fi",
    ],
    totalAmount: "Rs 21,000",
    amountLeftToPay: "Rs 4,000",
  },
  {
    value: "room-101",
    label: "Room - 101",
    roomType: "Deluxe Room",
    floor: "Floor 1",
    nightlyRate: "Rs 5,500",
    maxOccupancy: "2",
    status: "Available",
    facilities: ["Wi-Fi", "Mini Bar", "TV", "Air Conditioning"],
    totalAmount: "Rs 24,000",
    amountLeftToPay: "Rs 5,000",
  },
  {
    value: "room-303",
    label: "Room - 303",
    roomType: "Suite",
    floor: "Floor 3",
    nightlyRate: "Rs 8,000",
    maxOccupancy: "4",
    status: "Available",
    facilities: ["Wi-Fi", "Bathtub", "Balcony", "Smart TV"],
    totalAmount: "Rs 35,000",
    amountLeftToPay: "Rs 8,000",
  },
]

const reservedRoomOptions: CheckInRoomDetails[] = [
  {
    ...walkInRoomOptions[0],
    value: "reserved-room-202",
    guestName: "Pramesh Katuwal",
    guestPhone: "9815364055",
    guestCheckInDate: "2026-04-11",
    guestCheckOutDate: "2026-04-15",
    guestCount: "2",
    guestSpecialNote: "Late arrival expected",
    guestAmountPaid: "Rs 17,000",
  },
  {
    ...walkInRoomOptions[1],
    value: "reserved-room-101",
    guestName: "Pramesh Katuwal",
    guestPhone: "9815364055",
    guestCheckInDate: "2026-04-12",
    guestCheckOutDate: "2026-04-14",
    guestCount: "2",
    guestSpecialNote: "High floor preferred",
    guestAmountPaid: "Rs 19,000",
  },
]

export function CheckInModal({ open, onOpenChange }: CheckInModalProps) {
  const [activeTab, setActiveTab] = useState<CheckInTab>("walk-in")
  const [selectedRoom, setSelectedRoom] = useState<string>("")
  const roomSelectId = useId()

  const { data: rooms = [], isLoading: isLoadingRooms } = useQuery({
    queryKey: ["client", "dashboard", "rooms"],
    queryFn: getRooms,
    enabled: open,
  })

  const { data: facilityItems = [], isLoading: isLoadingFacilities } = useQuery({
    queryKey: ["client", "dashboard", "facility-items"],
    queryFn: getRoomFacilityItems,
    enabled: open,
  })

  const isLoading = isLoadingRooms || isLoadingFacilities

  const facilityMap = useMemo(() => {
    const map = new Map<number | string, string>()
    for (const item of facilityItems) {
      map.set(item.id, item.name)
      map.set(String(item.id), item.name)
    }
    return map
  }, [facilityItems])

  const isReservedTab = activeTab === "reserved"

  const roomOptions: CheckInRoomDetails[] = useMemo(() => {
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
      // map mock fields for reserved tab
      guestName: isReservedTab ? "Reserved Guest" : undefined,
      guestPhone: isReservedTab ? "9812345678" : undefined,
      guestCheckInDate: isReservedTab ? new Date().toISOString().split("T")[0] : undefined,
      guestCheckOutDate: isReservedTab ? new Date().toISOString().split("T")[0] : undefined,
      guestCount: isReservedTab ? "2" : undefined,
      guestSpecialNote: isReservedTab ? "Needs extra bed" : undefined,
      guestAmountPaid: isReservedTab ? "Rs 0" : undefined,
    }))
  }, [rooms, isReservedTab, facilityMap])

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
      selectPlaceholder={isLoading ? "Loading rooms..." : "Option"}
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