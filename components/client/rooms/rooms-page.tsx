"use client"

import { useState, useMemo } from "react"
import { RoomsTopBar } from "./cards/rooms-top-bar"
import { RoomsStatCards } from "./cards/rooms-stat-cards"
import { RoomsContent } from "./contents/rooms-content"
import { mockRooms, type RoomFilters } from "@/lib/client/rooms/room.data"

export function RoomsPageContent() {
  const [filters, setFilters] = useState<RoomFilters>({
    status: [],
    floors: [],
    searchTerm: "",
  })

  const filteredRooms = useMemo(() => {
    return mockRooms.filter((room) => {
      const statusMatch =
        filters.status.length === 0 || filters.status.includes(room.status)
      const floorMatch =
        filters.floors.length === 0 || filters.floors.includes(room.floor)
      const searchMatch =
        filters.searchTerm === "" ||
        room.roomNo.toLowerCase().includes(filters.searchTerm.toLowerCase())

      return statusMatch && floorMatch && searchMatch
    })
  }, [filters])

  const stats = useMemo(() => {
    const total = mockRooms.length
    const occupied = mockRooms.filter((r) => r.status === "occupied").length
    const available = mockRooms.filter((r) => r.status === "available").length
    const mostBooked = mockRooms.reduce(
      (prev, current) =>
        prev.status === "occupied" && current.status === "occupied"
          ? prev
          : current,
      mockRooms[0]
    )

    return {
      totalRooms: total,
      occupiedRooms: occupied,
      availableRooms: available,
      mostBookedRoom: mostBooked.roomNo,
    }
  }, [])

  return (
    <section className="space-y-4">
      <RoomsTopBar />
      <RoomsStatCards stats={stats} />
      <RoomsContent rooms={filteredRooms} filters={filters} setFilters={setFilters} allRooms={mockRooms} />
    </section>
  )
}
