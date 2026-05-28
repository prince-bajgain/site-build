import { Button } from "@/components/ui/button"

import {
  CheckOutRoomSummary,
  type CheckOutRoomDetails,
} from "./check-out-room-summary"

type EarlyCheckOutFormProps = {
  room: CheckOutRoomDetails
  isSaving?: boolean
  onCancel: () => void
  onSubmit: () => Promise<void> | void
}

export function EarlyCheckOutForm({ room, isSaving, onCancel, onSubmit }: EarlyCheckOutFormProps) {
  const handleCheckOutClick = async () => {
    await onSubmit()
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <div className="space-y-2 border border-border/60 p-3">
        <h3 className="text-lg font-semibold text-neutral-9">Early Checkout</h3>

        <p className="text-sm text-muted-foreground">
          Checkout is now handled by the booking checkout endpoint.
        </p>
      </div>

      <CheckOutRoomSummary room={room} />

      <div className="space-y-1.5">
        <div className="flex items-center justify-between bg-success-2 px-3 py-2">
          <span className="font-medium text-success-9">Refund Amount</span>
          <span className="font-semibold text-success-9">{room.refundAmount}</span>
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
