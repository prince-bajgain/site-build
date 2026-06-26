import { useEffect } from "react"

type CheckInRoomSummaryProps = {
  room: CheckInRoomDetails
}

export type CheckInRoomDetails = {
  value: string
  label: string
  price?: number,
  roomType: string
  floor: string
  nightlyRate: string
  maxOccupancy: string
  status: string
  facilities: string[]
  totalAmount: string
  amountLeftToPay: string
  bookingId?: string
  guestName?: string
  guestPhone?: string
  guestEmail?: string
  guestCheckInDate?: string
  guestCheckOutDate?: string
  guestCount?: string
  guestSpecialNote?: string
  guestAmountPaid?: string
}

export type CheckInData = {
  booking: null;
  room: number;
  check_in: string;
  check_out: string;
  total_amount: number;
  paid_amount: number;
  discount: number;
  guests: number;
};

export function CheckInRoomSummary({ room }: CheckInRoomSummaryProps) {
  const compactRoomType = room.roomType.replace(/\s*Room$/i, "")

  useEffect(()=>{
    console.log("Room Data:",room)
  },[room])

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-primary-6 px-3 py-2.5 text-white">
        <div>
          <p className="text-lg font-semibold">{room.label}</p>
          <p className="text-xs text-white/90">
            {compactRoomType} | {room.floor}
          </p>
        </div>
        <p className="text-lg font-semibold">
          {room.nightlyRate}
          <span className="text-xs font-medium text-white/90">/night</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="border border-border/60 p-2">
          <p className="text-xs text-muted-foreground">Max Occupancy</p>
          <p className="mt-1 text-2xl leading-none font-semibold text-foreground">{room.maxOccupancy}</p>
        </div>
        <div className="border border-border/60 p-2">
          <p className="text-xs text-muted-foreground">Room Type</p>
          <p className="mt-1 text-xl leading-none font-semibold text-foreground">{compactRoomType}</p>
        </div>
        <div className="border border-border/60 p-2">
          <p className="text-xs text-muted-foreground">Status</p>
          <span className="mt-1 inline-flex bg-success-3 px-2 py-0.5 text-xs font-medium text-success-9">
            {room.status}
          </span>
        </div>
      </div>

      <div className="border border-border/60 p-2.5">
        <p className="text-xs text-muted-foreground">Room Facilities</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {room.facilities.map((facility) => (
            <span
              key={facility}
              className="inline-flex bg-primary-1 px-2 py-0.5 text-xs text-primary-6"
            >
              {facility}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
