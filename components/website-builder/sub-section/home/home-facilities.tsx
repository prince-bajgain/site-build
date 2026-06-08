"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import FacilityItemAddModal from "@/components/website-builder/modals/facility-modal/facility-items-modal"
import FacilityItemTable from "@/components/website-builder/builders/facility-builder/facility-item-table"
import type { RoomFacilityItemApiItem } from "@/types/client/website-builder/facility-items"
import {
    createRoomFacilityItem,
    deleteRoomFacilityItem,
    getRoomFacilityItems,
    updateRoomFacilityItem,
} from "@/services/client/website-builder/rooms/room-facility-item.api"

type ModalMode = "add" | "view" | "edit"

interface FacilityItemSectionProps {
    openAddModalSignal?: number
}

let cachedFacilityItems: RoomFacilityItemApiItem[] | null = null

export default function FacilityItemSection({
    openAddModalSignal,
}: FacilityItemSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<RoomFacilityItemApiItem[]>(() => cachedFacilityItems ?? [])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<RoomFacilityItemApiItem | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedFacilityItems === null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 5

    const updateFacilityItems = useCallback((updater: (previous: RoomFacilityItemApiItem[]) => RoomFacilityItemApiItem[]) => {
        setValues((previous) => {
            const nextItems = updater(previous)
            cachedFacilityItems = nextItems
            return nextItems
        })
    }, [])

    useEffect(() => {
        if (cachedFacilityItems) {
            setValues([...cachedFacilityItems])
            setIsLoading(false)
            return
        }

        let isMounted = true

        const loadFacilityItems = async () => {
            setIsLoading(true)
            try {
                const items = await getRoomFacilityItems()
                if (!isMounted) return

                cachedFacilityItems = items
                setValues(items)
            } catch (error) {
                console.error("Failed to fetch facility items:", error)
                toast.error("Failed to load facility items")
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadFacilityItems()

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
        updateFacilityItems((currentValues) => currentValues.filter((value) => value.id !== id))

        try {
            await deleteRoomFacilityItem(id)
            toast.success("Facility item moved to trash")
        } catch (error) {
            console.error("Failed to delete facility item:", error)
            cachedFacilityItems = previousValues
            setValues(previousValues)
            toast.error("Failed to delete facility item")
        }
    }

    const handleAddValue = async (newvalues: { name: string; category: number }) => {
        try {
            const created = await createRoomFacilityItem({
                name: newvalues.name,
                category: newvalues.category,
            })
            updateFacilityItems((previous) => [created, ...previous])
            toast.success("Facility item created successfully")
        } catch (error) {
            console.error("Failed to create facility item:", error)
            toast.error("Failed to create facility item")
        }
    }

    const handleUpdatevalue = async (id: string, values: { name: string; category: number }) => {
        const numericId = Number(id)

        try {
            const updated = await updateRoomFacilityItem(numericId, {
                name: values.name,
                category: values.category,
            })

            updateFacilityItems((previous) =>
                previous.map((value) =>
                    value.id === numericId ? updated : value,
                ),
            )
            toast.success("Facility item updated successfully")
        } catch (error) {
            console.error("Failed to update facility item:", error)
            toast.error("Failed to update facility item")
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading facility items...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <FacilityItemTable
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

            <FacilityItemAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ?? undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}
