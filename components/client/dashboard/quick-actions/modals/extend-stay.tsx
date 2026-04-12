"use client"

import { useId, useState } from "react"

import { QuickActionModalShell } from "../quick-action-modal-shell"
import {
  ExtendStayForm,
  type ExtendStayRoomDetails,
} from "../sub-modals/extend-stay/extend-stay-form"

type ExtendStayModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const extendStayRoomOptions: ExtendStayRoomDetails[] = [
  {
    value: "room-202",
    label: "Room - 202",
    guestName: "Aakash Chaudhary",
    guestPhone: "9826079749",
    checkedInDate: "2082-03-10",
    checkedOutDate: "2082-03-14",
    nights: "3 nights",
    roomCharges: "Rs 16,000",
    foodServices: "Rs 1,000",
    extraAmountToPay: "Rs 4,000",
    totalAmount: "Rs 21,000",
  },
  {
    value: "room-101",
    label: "Room - 101",
    guestName: "Pramesh Katuwal",
    guestPhone: "9815364055",
    checkedInDate: "2082-03-12",
    checkedOutDate: "2082-03-16",
    nights: "4 nights",
    roomCharges: "Rs 18,000",
    foodServices: "Rs 2,000",
    extraAmountToPay: "Rs 5,000",
    totalAmount: "Rs 25,000",
  },
]

export function ExtendStayModal({ open, onOpenChange }: ExtendStayModalProps) {
  const [selectedRoom, setSelectedRoom] = useState("")
  const roomSelectId = useId()

  const selectedRoomDetails = extendStayRoomOptions.find((room) => room.value === selectedRoom)

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedRoom("")
    }

    onOpenChange(nextOpen)
  }

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Extend Stay"
      description="Select a room and extend the stay."
      selectLabel="Select Hotel Room"
      selectedRoom={selectedRoom}
      onSelectedRoomChange={setSelectedRoom}
      roomOptions={extendStayRoomOptions}
      roomSelectId={roomSelectId}
      selectPlaceholder="Option"
    >
      {selectedRoomDetails && (
        <ExtendStayForm room={selectedRoomDetails} onCancel={() => handleModalOpenChange(false)} />
      )}
    </QuickActionModalShell>
  )
}
