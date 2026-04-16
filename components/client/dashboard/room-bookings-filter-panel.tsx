"use client"

import { useMemo, useState, type Dispatch, type SetStateAction } from "react"

import { SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type RoomFilterSection = "room" | "check-in-check-out" | "status"

type RoomBookingsFilters = {
  rooms: string[]
  checkInCheckout: string[]
  statuses: string[]
}

type RoomBookingsFilterPanelProps = {
  className?: string
  onApply?: (filters: RoomBookingsFilters) => void
}

const roomOptions = ["Room 201", "Room 202", "Room 203", "Room 204", "Room 205"]
const checkInCheckoutOptions = [
  "Today Check In",
  "Today Check Out",
  "Upcoming Check In",
  "Upcoming Check Out",
]
const statusOptions = ["Booked", "Checked In", "Checked Out", "Cancel Reservation"]

export function RoomBookingsFilterPanel({ className, onApply }: RoomBookingsFilterPanelProps) {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<RoomFilterSection>("room")
  const [selectedRooms, setSelectedRooms] = useState<string[]>(["Room 201"])
  const [selectedCheckInCheckout, setSelectedCheckInCheckout] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])

  const hasSelectedFilters = useMemo(
    () =>
      selectedRooms.length > 0 ||
      selectedCheckInCheckout.length > 0 ||
      selectedStatuses.length > 0,
    [selectedRooms.length, selectedCheckInCheckout.length, selectedStatuses.length]
  )

  const toggleFilterValue = (
    value: string,
    setSelected: Dispatch<SetStateAction<string[]>>
  ) => {
    setSelected((current) => {
      if (current.includes(value)) {
        return current.filter((item) => item !== value)
      }

      return [...current, value]
    })
  }

  const sectionConfig = {
    room: {
      title: "Room",
      options: roomOptions,
      selected: selectedRooms,
      onToggle: (value: string) => toggleFilterValue(value, setSelectedRooms),
      columns: "grid-cols-2",
    },
    "check-in-check-out": {
      title: "Check In & Checkout",
      options: checkInCheckoutOptions,
      selected: selectedCheckInCheckout,
      onToggle: (value: string) => toggleFilterValue(value, setSelectedCheckInCheckout),
      columns: "grid-cols-1",
    },
    status: {
      title: "Status",
      options: statusOptions,
      selected: selectedStatuses,
      onToggle: (value: string) => toggleFilterValue(value, setSelectedStatuses),
      columns: "grid-cols-1",
    },
  } as const

  const activeConfig = sectionConfig[activeSection]

  const handleApply = () => {
    onApply?.({
      rooms: selectedRooms,
      checkInCheckout: selectedCheckInCheckout,
      statuses: selectedStatuses,
    })
    setOpen(false)
  }

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button className={cn("h-9 rounded-none px-4 text-sm font-medium", className)}>
          <SlidersHorizontal className="size-4" />
          Filter by
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-140 max-w-[calc(100vw-2rem)] overflow-hidden rounded-sm p-0"
      >
        <div className="grid grid-cols-[13rem_minmax(0,1fr)]">
          <div className="border-r border-border/60 p-3">
            <button
              type="button"
              onClick={() => setActiveSection("room")}
              className={cn(
                "w-full rounded-sm px-3 py-2 text-left text-sm font-medium transition-colors",
                activeSection === "room" ? "bg-muted text-foreground" : "text-foreground hover:bg-muted/60"
              )}
            >
              Room
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("check-in-check-out")}
              className={cn(
                "mt-2 w-full rounded-sm px-3 py-2 text-left text-sm font-medium transition-colors",
                activeSection === "check-in-check-out"
                  ? "bg-muted text-foreground"
                  : "text-foreground hover:bg-muted/60"
              )}
            >
              Check In &amp; Checkout
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("status")}
              className={cn(
                "mt-2 w-full rounded-sm px-3 py-2 text-left text-sm font-medium transition-colors",
                activeSection === "status"
                  ? "bg-muted text-foreground"
                  : "text-foreground hover:bg-muted/60"
              )}
            >
              Status
            </button>
          </div>

          <div className="flex flex-col">
            <div className="space-y-3 p-4">
              <p className="text-sm font-medium text-foreground">{activeConfig.title}</p>

              <div className={cn("grid gap-x-8 gap-y-3", activeConfig.columns)}>
                {activeConfig.options.map((option) => {
                  const checked = activeConfig.selected.includes(option)

                  return (
                    <label key={option} className="flex cursor-pointer items-center gap-2 text-base font-medium text-foreground">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => activeConfig.onToggle(option)}
                        className="size-4 rounded-sm border-border accent-primary-6"
                      />
                      {option}
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="mt-auto flex items-center justify-end gap-2 border-t border-border/60 p-3">
              <Button variant="outline" className="h-9 min-w-34 rounded-sm" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                className="h-9 min-w-42 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!hasSelectedFilters}
                onClick={handleApply}
              >
                Apply Filter
              </Button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
