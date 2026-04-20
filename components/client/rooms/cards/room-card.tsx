"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Edit, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Room } from "@/lib/client/rooms/room.data"

interface RoomCardProps {
  room: Room
}

const statusConfig = {
  occupied: { label: "Occupied", className: "bg-primary-6 text-primary-1" },
  available: { label: "Available", className: "bg-success-6 text-success-1" },
  maintenance: {
    label: "Maintenance",
    className: "bg-secondary-4 text-secondary-1",
  },
  cleaning: { label: "Needs Cleaning", className: "bg-warning-5 text-warning-1" },
}

export function RoomCard({ room }: RoomCardProps) {
  const status = statusConfig[room.status as keyof typeof statusConfig]

  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card hover:shadow-md transition-shadow">

      <div className="relative w-full aspect-video overflow-hidden bg-muted">
        <Image
          src={room.image}
          alt={`Room ${room.roomNo}`}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
            <Eye className="size-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Room {room.roomNo}</h3>
            <p className="text-xs text-muted-foreground">{room.beds}</p>
          </div>
          <Badge className={cn("text-xs", status.className)}>
            {status.label}
          </Badge>
        </div>

        <div>
          <p className="text-xs text-muted-foreground mb-1">{room.type}</p>
          <p className="text-lg font-semibold text-foreground">
            Rs {room.price}
            <span className="text-xs text-muted-foreground ml-1">Per Night</span>
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 gap-2"
            onClick={() => {}}
          >
            <Eye className="size-3" />
            Visible
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="gap-2"
            onClick={() => {}}
          >
            <Edit className="size-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => {}}
          >
            <Trash2 className="size-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
