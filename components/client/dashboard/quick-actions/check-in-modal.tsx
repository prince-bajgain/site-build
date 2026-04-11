"use client"

import { useId, useState } from "react"
import { CalendarDays } from "lucide-react"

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
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type CheckInModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const checkInTabs = [
  { id: "walk-in", label: "Walk In Guest" },
  { id: "reserved", label: "Reserved Room" },
] as const

type CheckInTab = (typeof checkInTabs)[number]["id"]

const roomOptions = [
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

export function CheckInModal({ open, onOpenChange }: CheckInModalProps) {
  const [activeTab, setActiveTab] = useState<CheckInTab>("walk-in")
  const [selectedRoom, setSelectedRoom] = useState<string>("")
  const roomSelectId = useId()
  const selectedRoomDetails = roomOptions.find((room) => room.value === selectedRoom)
  const hasSelectedRoom = Boolean(selectedRoomDetails)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-[calc(100%-2rem)] gap-4 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-170 sm:p-6" showCloseButton>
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
                onClick={() => setActiveTab(tab.id)}
                className={`-mb-px border-b pb-2 text-lg transition-colors ${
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
              Select Available Room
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
              <div className="flex items-center justify-between bg-secondary-4 px-3 py-2.5 text-white">
                <div>
                  <p className="text-lg font-semibold">{selectedRoomDetails.label}</p>
                  <p className="text-xs text-white/90">
                    {selectedRoomDetails.roomType} | {selectedRoomDetails.floor}
                  </p>
                </div>
                <p className="text-lg font-semibold">
                  {selectedRoomDetails.nightlyRate}
                  <span className="text-xs font-medium text-white/90">/night</span>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="border border-border/60 p-2.5">
                  <p className="text-xs text-muted-foreground">Max Occupancy</p>
                  <p className="mt-1 text-3xl leading-none font-semibold text-foreground">{selectedRoomDetails.maxOccupancy}</p>
                </div>
                <div className="border border-border/60 p-2.5">
                  <p className="text-xs text-muted-foreground">Room Type</p>
                  <p className="mt-1 text-3xl leading-none font-semibold text-foreground">{selectedRoomDetails.roomType}</p>
                </div>
                <div className="border border-border/60 p-2.5">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <span className="mt-1 inline-flex bg-success-3 px-2 py-1 text-xs font-medium text-success-9">
                    {selectedRoomDetails.status}
                  </span>
                </div>
              </div>

              <div className="border border-border/60 p-2.5">
                <p className="text-xs text-muted-foreground">Room Facilities</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedRoomDetails.facilities.map((facility) => (
                    <span
                      key={facility}
                      className="inline-flex bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-2">
                <h3 className="text-base font-medium text-neutral-8">Guest Information</h3>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Full Name</label>
                    <Input defaultValue="Aakash Chaudhary" className="h-10 rounded-none" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Guest Phone Number</label>
                    <Input defaultValue="982079749" className="h-10 rounded-none" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Check In Date</label>
                    <div className="relative">
                      <Input type="date" defaultValue="2082-03-10" className="h-10 rounded-none pr-8" />
                      <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Check Out Date</label>
                    <div className="relative">
                      <Input type="date" defaultValue="2082-03-14" className="h-10 rounded-none pr-8" />
                      <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Number of Guests</label>
                    <Input defaultValue="2" className="h-10 rounded-none" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Special Note</label>
                    <Input placeholder="Requests" className="h-10 rounded-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Amount Paid</label>
                  <Input defaultValue="NPR" className="h-10 rounded-none" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between bg-warning-2 px-3 py-2">
                    <span className="font-medium text-warning-9">Amount Left To Pay</span>
                    <span className="font-semibold text-warning-9">{selectedRoomDetails.amountLeftToPay}</span>
                  </div>
                  <div className="flex items-center justify-between bg-secondary-4 px-3 py-2 text-white">
                    <span className="font-medium">Total Amount</span>
                    <span className="font-semibold">{selectedRoomDetails.totalAmount}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 min-w-27 rounded-none"
                    onClick={() => onOpenChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="button" className="h-10 min-w-41 rounded-none">
                    Check In Guest
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}