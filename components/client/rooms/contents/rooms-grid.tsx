"use client"

import { useMemo } from "react"
import { RoomCard } from "../cards/room-card"
import type { Room } from "@/lib/client/rooms/room.data"

interface RoomsGridProps {
  rooms: Room[]
}

export function RoomsGrid({ rooms }: RoomsGridProps) {
  const roomsByFloor = useMemo(() => {
    const grouped = rooms.reduce(
      (acc, room) => {
        if (!acc[room.floor]) {
          acc[room.floor] = []
        }
        acc[room.floor].push(room)
        return acc
      },
      {} as Record<number, Room[]>
    )

    return Object.entries(grouped)
      .sort(([floorA], [floorB]) => Number(floorA) - Number(floorB))
      .map(([floor, floorRooms]) => ({
        floor: Number(floor),
        rooms: floorRooms,
      }))
  }, [rooms])

  return (
    <div className="space-y-8">
      {roomsByFloor.map(({ floor, rooms: floorRooms }) => (
        <div key={floor}>
          <h3 className="mb-4 text-base font-semibold text-foreground">
            Floor {floor}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {floorRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      ))}
      {rooms.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">No rooms found</p>
        </div>
      )}
    </div>
  )
}
