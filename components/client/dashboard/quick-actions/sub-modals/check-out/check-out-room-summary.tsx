type CheckOutRoomSummaryProps = {
  room: CheckOutRoomDetails
}

export type CheckOutRoomDetails = {
  value: string
  label: string
  guestName: string
  guestPhone: string
  guestCheckInDate: string
  guestCheckOutDate: string
  nights: string
  roomCharges: string
  foodServices: string
  amountPaid: string
  totalAmount: string
  refundAmount: string
}

export function CheckOutRoomSummary({ room }: CheckOutRoomSummaryProps) {
  return (
    <div className="space-y-3 border border-border/60 p-3">
      <div>
        <p className="text-2xl font-semibold text-neutral-9">{room.guestName}</p>
        <p className="text-base text-neutral-8">{room.guestPhone}</p>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Room</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.label}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Checked In Date</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.guestCheckInDate}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Checked Out Date</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.guestCheckOutDate}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Nights</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.nights}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Room Charges</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.roomCharges}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Food & Services</p>
          <p className="mt-1 text-xl font-semibold text-neutral-9">{room.foodServices}</p>
        </div>
      </div>
    </div>
  )
}
