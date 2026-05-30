"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import Pagination from "@/components/common/pagination"
import RoomAddModal from "@/components/website-builder/modals/home-modal/room-modal"
import RoomsTable from "@/components/website-builder/builders/home-builder/rooms-table"
import { INITIAL_ROOMS, Rooms } from "@/lib/website-builder/room-tables"

type ModalMode = "add" | "view" | "edit"

interface RoomSuitesSectionProps {
    openAddModalSignal?: number
}

export default function RoomSuitesSection({
    openAddModalSignal,
}: RoomSuitesSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [rooms, setRooms] = useState(INITIAL_ROOMS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedRoom, setSelectedRoom] = useState<Rooms | null>(null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 6

    const totalPages = Math.max(1, Math.ceil(rooms.length / itemsPerPage))

    const paginatedRooms = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return rooms.slice(start, start + itemsPerPage)
    }, [rooms, currentPage])

    const toggleVisibility = (id: string) => {
        setRooms((prev) =>
            prev.map((room) =>
                room.id === id
                    ? { ...room, visibleOnSite: !room.visibleOnSite }
                    : room
            )
        )
    }

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedRoom(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const handleViewDetails = (id: string) => {
        const room = rooms.find((item) => item.id === id)
        if (room) {
            setSelectedRoom(room)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const room = rooms.find((item) => item.id === id)
        if (room) {
            setSelectedRoom(room)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleMoveToTrash = (id: string) => {
        setRooms((prev) => prev.filter((item) => item.id !== id))
    }

    const handleAddRoom = (values: {
        roomName: string
        roomPhoto: string[]
        facilities: string[]
        price: string
        roomLink: string
        visibleOnSite: boolean
    }) => {
        const newRoom: Rooms = {
            id: String(rooms.length + 1),
            roomName: values.roomName,
            roomPhoto: values.roomPhoto,
            facilities: values.facilities,
            price: values.price,
            roomLink: values.roomLink,
            visibleOnSite: true,
        }

        setRooms((prev) => [newRoom, ...prev])
    }

    const handleUpdateRoom = (
        id: string,
        values: { roomName: string; roomPhoto: string[]; facilities: string[]; price: string; roomLink: string; visibleOnSite: boolean }
    ) => {
        setRooms((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        roomName: values.roomName,
                        roomPhoto: values.roomPhoto,
                        facilities: values.facilities,
                        price: values.price,
                        roomLink: values.roomLink,
                        visibleOnSite: values.visibleOnSite,
                    }
                    : item
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <RoomsTable
                    rooms={paginatedRooms}
                    onToggleVisibility={toggleVisibility}
                    onViewDetails={handleViewDetails}
                    onEditDetails={handleEditDetails}
                    onMoveToTrash={handleMoveToTrash}
                />

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <RoomAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                room={selectedRoom ? { ...selectedRoom } : undefined}
 
            />
        </>
    )
}