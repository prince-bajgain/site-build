"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Room, RoomFilters } from "@/lib/client/rooms/room.data"

interface RoomsFiltersProps {
  filters: RoomFilters
  setFilters: (filters: RoomFilters) => void
  allRooms: Room[]
}

const STATUS_OPTIONS = [
  { value: "occupied", label: "Occupied" },
  { value: "available", label: "Available" },
  { value: "maintenance", label: "Maintenance" },
  { value: "cleaning", label: "Needs Cleaning" },
]

export function RoomsFilters({
  filters,
  setFilters,
  allRooms,
}: RoomsFiltersProps) {
  const floors = Array.from(new Set(allRooms.map((r) => r.floor))).sort(
    (a, b) => a - b
  )

  const handleStatusChange = (status: string, checked: boolean) => {
    const newStatuses = checked
      ? [...filters.status, status]
      : filters.status.filter((s) => s !== status)

    setFilters({ ...filters, status: newStatuses })
  }

  const handleFloorChange = (floor: number, checked: boolean) => {
    const newFloors = checked
      ? [...filters.floors, floor]
      : filters.floors.filter((f) => f !== floor)

    setFilters({ ...filters, floors: newFloors })
  }

  const handleResetFilters = () => {
    setFilters({
      status: [],
      floors: [],
      searchTerm: "",
    })
  }

  return (
    <div className="w-48 shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleResetFilters}
          className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
        >
          Reset Filters
        </Button>
      </div>

      <Separator className="mb-4" />

      <div className="space-y-6">

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Status</h4>
          <div className="space-y-2">
            {STATUS_OPTIONS.map((option) => (
              <div key={option.value} className="flex items-center gap-2">
                <Checkbox
                  id={`status-${option.value}`}
                  checked={filters.status.includes(option.value)}
                  onCheckedChange={(checked) =>
                    handleStatusChange(option.value, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`status-${option.value}`}
                  className="cursor-pointer text-sm text-muted-foreground hover:text-foreground"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Floor Filter */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Floor</h4>
          <div className="space-y-2">
            {floors.map((floor) => (
              <div key={floor} className="flex items-center gap-2">
                <Checkbox
                  id={`floor-${floor}`}
                  checked={filters.floors.includes(floor)}
                  onCheckedChange={(checked) =>
                    handleFloorChange(floor, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`floor-${floor}`}
                  className="cursor-pointer text-sm text-muted-foreground hover:text-foreground"
                >
                  Floor {floor}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
