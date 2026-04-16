"use client"

import { useMemo, useState, type Dispatch, type SetStateAction } from "react"

import { CalendarDays, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type RoomFilterSection = "room" | "check-in-check-out" | "status"

type RoomBookingsFilters = {
  rooms: string[]
  checkInDate: string
  checkOutDate: string
  statuses: string[]
}

type RoomBookingsFilterPanelProps = {
  className?: string
  onApply?: (filters: RoomBookingsFilters) => void
}

const roomOptions = ["Room 201", "Room 202", "Room 203", "Room 204", "Room 205"]
const statusOptions = ["Available", "Occupied", "Maintenance", "Needs Cleaning"]

export function RoomBookingsFilterPanel({ className, onApply }: RoomBookingsFilterPanelProps) {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<RoomFilterSection>("room")
  const [selectedRooms, setSelectedRooms] = useState<string[]>(["Room 201"])
  const [checkInDate, setCheckInDate] = useState("")
  const [checkOutDate, setCheckOutDate] = useState("")
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(["Available"])

  const hasSelectedFilters = useMemo(
    () =>
      selectedRooms.length > 0 ||
      Boolean(checkInDate) ||
      Boolean(checkOutDate) ||
      selectedStatuses.length > 0,
    [selectedRooms.length, checkInDate, checkOutDate, selectedStatuses.length]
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

  const checkboxOptions = activeSection === "room" ? roomOptions : statusOptions
  const selectedOptions = activeSection === "room" ? selectedRooms : selectedStatuses
  const toggleSelectedOption = (value: string) => {
    if (activeSection === "room") {
      toggleFilterValue(value, setSelectedRooms)
      return
    }

    toggleFilterValue(value, setSelectedStatuses)
  }
  const checkboxGridColumns = activeSection === "room" ? "grid-cols-2" : "grid-cols-1"

  const handleApply = () => {
    onApply?.({
      rooms: selectedRooms,
      checkInDate,
      checkOutDate,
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
        className="w-lg max-w-[calc(100vw-2rem)] overflow-hidden rounded-sm p-0"
      >
        <div className="grid grid-cols-[11.5rem_minmax(0,1fr)]">
          <div className="border-r border-border/60 p-3">
            <button
              type="button"
              onClick={() => setActiveSection("room")}
              className={cn(
                "w-full rounded-sm px-3 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors",
                activeSection === "room" ? "bg-muted text-foreground" : "text-foreground hover:bg-muted/60"
              )}
            >
              Room
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("check-in-check-out")}
              className={cn(
                "mt-2 w-full rounded-sm px-3 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors",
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
                "mt-2 w-full rounded-sm px-3 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors",
                activeSection === "status"
                  ? "bg-muted text-foreground"
                  : "text-foreground hover:bg-muted/60"
              )}
            >
              Status
            </button>
          </div>

          <div className="flex flex-col">
            {activeSection === "check-in-check-out" ? (
              <div className="space-y-3 p-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Check In Date</label>
                  <div className="relative">
                    <Input
                      value={checkInDate}
                      onChange={(event) => setCheckInDate(event.target.value)}
                      placeholder="YYYY-MM-DD"
                      className="h-10 rounded-sm border-border/60 pr-10 text-sm"
                    />
                    <CalendarDays className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Check Out Date</label>
                  <div className="relative">
                    <Input
                      value={checkOutDate}
                      onChange={(event) => setCheckOutDate(event.target.value)}
                      placeholder="YYYY-MM-DD"
                      className="h-10 rounded-sm border-border/60 pr-10 text-sm"
                    />
                    <CalendarDays className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 p-4">
                <div className={cn("grid gap-x-6 gap-y-3", checkboxGridColumns)}>
                  {checkboxOptions.map((option) => {
                    const checked = selectedOptions.includes(option)

                    return (
                      <label key={option} className="flex cursor-pointer items-center gap-2 text-base font-medium text-foreground">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelectedOption(option)}
                          className="size-4 rounded-sm border-border accent-primary-6"
                        />
                        {option}
                      </label>
                    )
                  })}
                </div>
              </div>
            )}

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
