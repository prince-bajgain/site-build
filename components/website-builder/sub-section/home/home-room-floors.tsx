"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import FloorAddModal from "@/components/website-builder/modals/room-modal/floor-modal"
import FloorTable from "@/components/website-builder/builders/room-builder/floor-table"
import type { RoomFloorApiItem } from "@/types/client/website-builder/floor-items"
import {
    createRoomFloor,
    deleteRoomFloor,
    getRoomFloors,
    updateRoomFloor,
} from "@/services/client/website-builder/rooms/room-floor.api"

type ModalMode = "add" | "view" | "edit"
    
interface FloorValueSectionProps {
    openAddModalSignal?: number
}

let cachedFloors: RoomFloorApiItem[] | null = null

export default function FloorValueSection({
    openAddModalSignal,
}: FloorValueSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<RoomFloorApiItem[]>(() => cachedFloors ?? [])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<RoomFloorApiItem | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedFloors === null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 5

    const updateFloors = useCallback((updater: (previous: RoomFloorApiItem[]) => RoomFloorApiItem[]) => {
        setValues((previous) => {
            const nextFloors = updater(previous)
            cachedFloors = nextFloors
            return nextFloors
        })
    }, [])

    useEffect(() => {
        if (cachedFloors) {
            setValues([...cachedFloors])
            setIsLoading(false)
            return
        }

        let isMounted = true

        const loadFloors = async () => {
            setIsLoading(true)
            try {
                const floors = await getRoomFloors()
                if (!isMounted) return

                cachedFloors = floors
                setValues(floors)
            } catch (error) {
                console.error("Failed to fetch floors:", error)
                toast.error("Failed to load floors")
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadFloors()

        return () => {
            isMounted = false
        }
    }, [])

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedValue(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const totalPages = Math.max(1, Math.ceil(values.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return values.slice(start, start + itemsPerPage)
    }, [values, currentPage])

    const toggleVisibility = async (id: number) => {
        // Visibility toggle not supported by current API
        toast.info("Visibility toggle is not available for this item type")
    }

    const handleViewDetails = (id: number) => {
        const value = values.find((v) => v.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: number) => {
        const value = values.find((v) => v.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleMoveToTrash = async (id: number) => {
        const previousValues = values
        updateFloors((currentValues) => currentValues.filter((value) => value.id !== id))

        try {
            await deleteRoomFloor(id)
            toast.success("Floor moved to trash")
        } catch (error) {
            console.error("Failed to delete floor:", error)
            cachedFloors = previousValues
            setValues(previousValues)
            toast.error("Failed to delete floor")
        }
    }

    const handleAddValue = async (newvalues: { name: string }) => {
        try {
            const created = await createRoomFloor({
                name: newvalues.name,
            })
            updateFloors((previous) => [created, ...previous])
            toast.success("Floor created successfully")
        } catch (error) {
            console.error("Failed to create floor:", error)
            toast.error("Failed to create floor")
        }
    }

    const handleUpdatevalue = async (id: string, values: { name: string }) => {
        const numericId = Number(id)

        try {
            const updated = await updateRoomFloor(numericId, {
                name: values.name,
            })

            updateFloors((previous) =>
                previous.map((value) =>
                    value.id === numericId ? updated : value,
                ),
            )
            toast.success("Floor updated successfully")
        } catch (error) {
            console.error("Failed to update floor:", error)
            toast.error("Failed to update floor")
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading floors...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <FloorTable
                    values={paginatedValues}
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

            <FloorAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ? { id: String(selectedValue.id), name: selectedValue.name, description: "" } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}
