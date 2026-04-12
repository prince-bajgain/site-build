import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  CheckOutRoomSummary,
  type CheckOutRoomDetails,
} from "./check-out-room-summary"

type EarlyCheckOutFormProps = {
  room: CheckOutRoomDetails
  onCancel: () => void
}

export function EarlyCheckOutForm({ room, onCancel }: EarlyCheckOutFormProps) {
  const handleCheckOutClick = () => {
    onCancel()
    showAppToast({
      title: "Checked Out",
      subtitle: "Guest checked out successfully",
    })
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
      <div className="space-y-2 border border-border/60 p-3">
        <h3 className="text-lg font-semibold text-neutral-9">Early Checkout</h3>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">How many days early is the guest leaving?</label>
            <Input placeholder="Enter days leaving early" className="h-10 rounded-none" />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Refund Percentage</label>
            <Select>
              <SelectTrigger className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0">
                <SelectValue placeholder="Choose Refund Percentage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10%</SelectItem>
                <SelectItem value="20">20%</SelectItem>
                <SelectItem value="30">30%</SelectItem>
                <SelectItem value="40">40%</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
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
          className="h-10 min-w-41 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleCheckOutClick}
        >
          Check Out Guest
        </Button>
      </div>
    </div>
  )
}
