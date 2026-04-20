import { BedDouble, DoorOpen, Eye, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RoomsStatCardsProps {
  stats: {
    totalRooms: number
    occupiedRooms: number
    availableRooms: number
    mostBookedRoom: string
  }
}

const cardConfig = [
  {
    id: "total",
    label: "Total Rooms",
    icon: BedDouble,
    iconContainerClass: "bg-primary-6",
    iconClass: "text-primary-1",
  },
  {
    id: "most-booked",
    label: "Most Booked Room",
    icon: Zap,
    iconContainerClass: "bg-secondary-4",
    iconClass: "text-secondary-1",
  },
  {
    id: "occupied",
    label: "Occupied Rooms",
    icon: DoorOpen,
    iconContainerClass: "bg-secondary-4",
    iconClass: "text-secondary-1",
  },
  {
    id: "available",
    label: "Available Room",
    icon: Eye,
    iconContainerClass: "bg-success-6",
    iconClass: "text-success-1",
  },
]

export function RoomsStatCards({ stats }: RoomsStatCardsProps) {
  const values = [
    stats.totalRooms,
    `Room-${stats.mostBookedRoom}`,
    stats.occupiedRooms,
    stats.availableRooms,
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cardConfig.map((config, index) => {
        const Icon = config.icon

        return (
          <Card
            key={config.id}
            className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
          >
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded",
                    config.iconContainerClass
                  )}
                >
                  <Icon className={cn("size-5", config.iconClass)} />
                </span>
                <p className="text-sm font-medium text-neutral-600">{config.label}</p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-foreground">
                  {values[index]}
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
