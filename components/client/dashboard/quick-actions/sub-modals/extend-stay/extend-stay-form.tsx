import { CalendarDays } from "lucide-react"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export type ExtendStayRoomDetails = {
  value: string
  label: string
  guestName: string
  guestPhone: string
  currentCheckOutDate: string
  nightlyRate: string
}

type ExtendStayFormProps = {
  room: ExtendStayRoomDetails
  onCancel: () => void
}

export function ExtendStayForm({ room, onCancel }: ExtendStayFormProps) {
  const handleExtendClick = () => {
    onCancel()
    showAppToast({
      title: "Stay Extended",
      subtitle: "Guest stay has been extended successfully",
    })
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <div className="space-y-1 border border-border/60 p-3">
        <p className="text-lg font-semibold text-neutral-9">{room.guestName}</p>
        <p className="text-sm text-neutral-8">{room.guestPhone}</p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Current Check Out Date</label>
          <div className="relative">
            <Input type="date" defaultValue={room.currentCheckOutDate} className="h-10 rounded-none pr-8" readOnly />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Extend By (days)</label>
          <Input type="number" placeholder="Enter days" className="h-10 rounded-none" />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">New Check Out Date</label>
          <div className="relative">
            <Input type="date" className="h-10 rounded-none pr-8" />
            <CalendarDays className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Rate Per Night</label>
          <Input defaultValue={room.nightlyRate} className="h-10 rounded-none" readOnly />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button type="button" variant="outline" className="h-10 min-w-27 rounded-none" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleExtendClick}
        >
          Extend Stay
        </Button>
      </div>
    </div>
  )
}
