import { useState } from "react"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export type ExtendStayRoomDetails = {
  value: string
  label: string
  guestName: string
  guestPhone: string
  checkedInDate: string
  checkedOutDate: string
  nights: string
  roomCharges: string
  foodServices: string
  extraAmountToPay: string
  totalAmount: string
}

type ExtendStayFormProps = {
  room: ExtendStayRoomDetails
  onCancel: () => void
}

export function ExtendStayForm({ room, onCancel }: ExtendStayFormProps) {
  const [extendedDays, setExtendedDays] = useState("")

  const handleExtendClick = () => {
    const trimmedDays = extendedDays.trim()
    const dayText = trimmedDays.length > 0 ? `${trimmedDays} day${trimmedDays === "1" ? "" : "s"}` : "0 days"

    onCancel()
    showAppToast({
      title: "Stay Extended",
      subtitle: `Guest stay extended by ${dayText}`,
    })
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <div className="space-y-2 border border-border/60 p-3">
        <h3 className="text-2xl font-semibold text-neutral-9">Extend Stay</h3>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">How many more days guest want to stay ?</label>
          <Input
            type="number"
            value={extendedDays}
            onChange={(event) => setExtendedDays(event.target.value)}
            placeholder="Enter how many more days guest want to stay more"
            className="h-10 rounded-none"
          />
        </div>
      </div>

      <div className="space-y-3 border border-border/60 p-3">
        <div>
          <p className="text-lg font-semibold text-neutral-9">{room.guestName}</p>
          <p className="text-sm text-neutral-8">{room.guestPhone}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Room</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.label}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Checked In Date</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.checkedInDate}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Checked Out Date</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.checkedOutDate}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Nights</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.nights}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Room Charges</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.roomCharges}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Food & Services</p>
            <p className="mt-1 text-sm font-semibold text-neutral-9">{room.foodServices}</p>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between bg-warning-2 px-3 py-2">
          <span className="font-medium text-warning-9">Extra Amount To Pay</span>
          <span className="font-semibold text-warning-9">{room.extraAmountToPay}</span>
        </div>
        <div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
          <span className="font-medium">Total Amount</span>
          <span className="font-semibold">{room.totalAmount}</span>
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
