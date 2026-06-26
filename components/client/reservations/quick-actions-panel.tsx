"use client"

import { useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { quickActions } from "@/lib/client/dashboard.data"
import { CheckInModal } from "./quick-actions/modals/check-in"
import { ExtendStayModal } from "./quick-actions/modals/extend-stay"
import { CancelReservationModal } from "./quick-actions/modals/cancel-reservation"
import { AddRoomModal } from "./quick-actions/modals/add-room"
import { RoomServiceModal } from "./quick-actions/modals/room-service"
import { CheckOutModal } from "./quick-actions/modals/check-out"
import { ReservationList } from "@/schema/client/reservation/reservation.schema"
import { RoomApiItem } from "@/types/client/website-builder/room-payload.types"

type QuickActionsPanelProps = {
  allRows: ReservationList
  rooms: RoomApiItem[],
}


export function QuickActionsPanel({ rooms, allRows }: QuickActionsPanelProps) {
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false)
  const [isCheckOutModalOpen, setIsCheckOutModalOpen] = useState(false)
  const [isExtendStayModalOpen, setIsExtendStayModalOpen] = useState(false)
  const [isCancelReservationModalOpen, setIsCancelReservationModalOpen] = useState(false)
  const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false)
  const [isRoomServiceModalOpen, setIsRoomServiceModalOpen] = useState(false)

  const handleQuickActionClick = (actionId: string) => {
    if (actionId === "check-in") {
      setIsCheckInModalOpen(true)
      return
    }

    if (actionId === "check-out") {
      setIsCheckOutModalOpen(true)
      return
    }

    if (actionId === "extend-stay") {
      setIsExtendStayModalOpen(true)
      return
    }

    if (actionId === "cancel-reservation") {
      setIsCancelReservationModalOpen(true)
      return
    }

    if (actionId === "add-room") {
      setIsAddRoomModalOpen(true)
      return
    }

    if (actionId === "room-service") {
      setIsRoomServiceModalOpen(true)
    }
  }

  return (
    <>
      <Card className="gap-3 rounded-none border border-border/35 py-3 shadow-none ring-0">
        <CardHeader className="pb-0 pt-3">
          <CardTitle className="text-xl font-semibold text-foreground">Quick Action</CardTitle>
        </CardHeader>

        <CardContent className="pb-3">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => handleQuickActionClick(action.id)}
                  className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-none border border-border/40 bg-card px-3 py-4 text-left transition-colors hover:bg-muted"
                >
                  <span className="flex size-8 items-center justify-center rounded-none border border-primary-2/50 bg-primary-1 text-primary-6">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium text-neutral-9">{action.label}</span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <CheckInModal open={isCheckInModalOpen} rooms={rooms} onOpenChange={setIsCheckInModalOpen} />
      <CheckOutModal open={isCheckOutModalOpen} allRows={allRows} onOpenChange={setIsCheckOutModalOpen} />
      <ExtendStayModal open={isExtendStayModalOpen} allRows={allRows} onOpenChange={setIsExtendStayModalOpen} />
      <CancelReservationModal
        open={isCancelReservationModalOpen}
        allRows={allRows}
        onOpenChange={setIsCancelReservationModalOpen}
      />
      <AddRoomModal open={isAddRoomModalOpen} onOpenChange={setIsAddRoomModalOpen} />
      <RoomServiceModal allRows={allRows} open={isRoomServiceModalOpen} onOpenChange={setIsRoomServiceModalOpen} />
    </>
  )
}
