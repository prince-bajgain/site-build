import { Button } from "@/components/ui/button"

import {
  CheckOutRoomSummary,
  type CheckOutRoomDetails,
} from "./check-out-room-summary"

type TimelyCheckOutFormProps = {
  room: CheckOutRoomDetails
  isSaving?: boolean
  onCancel: () => void
  onSubmit: () => Promise<void> | void
}

export function TimelyCheckOutForm({ room, isSaving, onCancel, onSubmit }: TimelyCheckOutFormProps) {
  const handleCheckOutClick = async () => {
    await onSubmit()
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <CheckOutRoomSummary room={room} />

      <div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
        <span className="font-medium">Total Amount</span>
        <span className="font-semibold">{room.totalAmount}</span>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button type="button" variant="outline" className="h-10 min-w-27 rounded-none" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          disabled={isSaving}
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleCheckOutClick}
        >
          {isSaving ? "Updating..." : "Check Out Guest"}
        </Button>
      </div>
    </div>
  )
}

export type { CheckOutRoomDetails }
