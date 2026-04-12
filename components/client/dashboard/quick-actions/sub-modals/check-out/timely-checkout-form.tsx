import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import {
  CheckOutRoomSummary,
  type CheckOutRoomDetails,
} from "./check-out-room-summary"

type TimelyCheckOutFormProps = {
  room: CheckOutRoomDetails
  onCancel: () => void
}

export function TimelyCheckOutForm({ room, onCancel }: TimelyCheckOutFormProps) {
  const handleCheckOutClick = () => {
    onCancel()
    showAppToast({
      title: "Checked Out",
      subtitle: "Guest checked out successfully",
    })
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <CheckOutRoomSummary room={room} />

      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Amount Paid</label>
        <Input defaultValue={room.amountPaid} placeholder="Enter amount paid (Rs)" className="h-10 rounded-none" />
      </div>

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
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleCheckOutClick}
        >
          Check Out Guest
        </Button>
      </div>
    </div>
  )
}

export type { CheckOutRoomDetails }
