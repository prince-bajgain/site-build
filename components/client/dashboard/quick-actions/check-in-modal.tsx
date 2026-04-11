"use client"

import { useId, useState } from "react"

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
  { value: "room-101", label: "Room 101" },
  { value: "room-102", label: "Room 102" },
  { value: "room-103", label: "Room 103" },
]

export function CheckInModal({ open, onOpenChange }: CheckInModalProps) {
  const [activeTab, setActiveTab] = useState<CheckInTab>("walk-in")
  const [selectedRoom, setSelectedRoom] = useState<string>("")
  const roomSelectId = useId()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-2rem)] gap-4 rounded-none p-6 sm:max-w-170" showCloseButton>
        <DialogHeader className="gap-0 border-b border-border pb-3">
          <DialogTitle className="text-3xl font-semibold text-foreground">Check In</DialogTitle>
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
            <label htmlFor={roomSelectId} className="text-base text-neutral-8">
              Select Available Room
            </label>

            <Select value={selectedRoom} onValueChange={setSelectedRoom}>
              <SelectTrigger id={roomSelectId} className="h-10 rounded-none border-border/60 text-base">
                <SelectValue placeholder="Choose room" />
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
        </div>
      </DialogContent>
    </Dialog>
  )
}