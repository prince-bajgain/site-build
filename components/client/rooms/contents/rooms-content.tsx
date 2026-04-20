"use client"

import { RoomsFilters } from "../filters/rooms-filters"
import { RoomsSearchBar } from "../cards/rooms-search-bar"
import { RoomsGrid } from "./rooms-grid"
import type { Room, RoomFilters } from "@/lib/client/rooms/room.data"

interface RoomsContentProps {
  rooms: Room[]
  filters: RoomFilters
  setFilters: (filters: RoomFilters) => void
  allRooms: Room[]
}

export function RoomsContent({
  rooms,
  filters,
  setFilters,
  allRooms,
}: RoomsContentProps) {
  return (
    <div className="rounded-lg border border-border bg-background">
      <div className="border-b border-border p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Rooms</h2>
        <RoomsSearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={(searchTerm) =>
            setFilters({ ...filters, searchTerm })
          }
        />
      </div>

      <div className="flex gap-6 p-6">
        <RoomsFilters
          filters={filters}
          setFilters={setFilters}
          allRooms={allRooms}
        />

        <div className="flex-1">
          <RoomsGrid rooms={rooms} />
        </div>
      </div>
    </div>
  )
}
