"use client"

import { useId, useMemo, useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { CheckInGuestForm } from "../sub-modals/check-in/check-in-guest-form"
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

  const isReservedTab = activeTab === "reserved"

  const roomOptions = useMemo(
    () => (isReservedTab ? reservedRoomOptions : walkInRoomOptions),
    [isReservedTab]
  )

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
    <Dialog open={open} onOpenChange={handleModalOpenChange}>
      <DialogContent className="max-h-[88vh] max-w-[calc(100%-2rem)] gap-3 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-140 sm:p-5" showCloseButton>
        <DialogHeader className="gap-0 border-b border-border pb-3">
          <DialogTitle className="text-2xl font-semibold text-foreground">Check In</DialogTitle>
          <DialogDescription className="sr-only">
            Choose a check-in type and select an available room.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-8 border-b border-border">
            {checkInTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`-mb-px border-b pb-2 text-base transition-colors ${
                  activeTab === tab.id
                    ? "border-foreground font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <label htmlFor={roomSelectId} className="text-sm text-neutral-8">
              {selectRoomLabel}
            </label>

            <Select value={selectedRoom} onValueChange={setSelectedRoom}>
              <SelectTrigger id={roomSelectId} className="h-10 rounded-none border-border/60 text-sm">
                <SelectValue placeholder="Option" />
              </SelectTrigger>
              <SelectContent>
                {roomOptions.map((room) => (
                  <SelectItem key={room.value} value={room.value}>
                    {room.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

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
        </div>
      </DialogContent>
    </Dialog>
  )
}