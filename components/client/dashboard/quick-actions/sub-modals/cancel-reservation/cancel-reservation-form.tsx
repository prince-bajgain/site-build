import { useMutation, useQueryClient } from "@tanstack/react-query"
import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import { cancelBooking } from "@/services/client/dashboard/cancel-reservation.api"

export type CancelReservationRoomDetails = {
  value: string
  label: string
  guestName: string
  guestPhone: string
  checkedInDate: string
  checkedOutDate: string
  nights: string
  roomCharges: string
  foodServices: string
  totalAmount: string
}

type CancelReservationFormProps = {
  room: CancelReservationRoomDetails
  onCancel: () => void
}

export function CancelReservationForm({ room, onCancel }: CancelReservationFormProps) {
  const queryClient = useQueryClient()

  const handleKeepReservationClick = () => {
    onCancel()
  }

  const cancelMutation = useMutation({
    mutationFn: () => cancelBooking(room.value),
    onSuccess: async (response) => {
      await queryClient.invalidateQueries({ queryKey: ["client", "dashboard", "bookings"] })
      onCancel()
      showAppToast({
        title: "Reservation Canceled",
        subtitle: response.message || `Reservation for ${room.label} canceled successfully`,
      })
    },
    onError: (error: any) => {
      showAppToast({
        title: "Cancellation Failed",
        subtitle: error?.response?.data?.message || error?.message || "Failed to cancel reservation",
      })
    },
  })

  const handleCancelReservationClick = () => {
    cancelMutation.mutate()
  }

  return (
    <div className="space-y-3 border-t border-border pt-2">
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

      <div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
        <span className="font-medium">Total Amount</span>
        <span className="font-semibold">{room.totalAmount}</span>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <Button
          type="button"
          disabled={cancelMutation.isPending}
          className="h-10 min-w-41 rounded-none border border-border bg-neutral-2 text-neutral-9 hover:bg-neutral-3"
          onClick={handleKeepReservationClick}
        >
          Keep Reservation
        </Button>
        <Button
          type="button"
          disabled={cancelMutation.isPending}
          className="h-10 min-w-49 rounded-none bg-danger-7 text-white hover:bg-danger-8"
          onClick={handleCancelReservationClick}
        >
          {cancelMutation.isPending ? "Canceling..." : "Cancel Reservation"}
        </Button>
      </div>
    </div>
  )
}
