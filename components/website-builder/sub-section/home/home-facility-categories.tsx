"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import FacilityCategoryAddModal from "@/components/website-builder/modals/facility-modal/facility-categories-modal"
import FacilityCategoryTable from "@/components/website-builder/builders/facility-builder/facility-category-table"
import type { RoomFacilityCategory } from "@/types/client/website-builder/facility-category-types"
import {
    createRoomFacilityCategory,
    deleteRoomFacilityCategory,
    getRoomFacilityCategories,
    updateRoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api"

type ModalMode = "add" | "view" | "edit"

interface FacilityCategorySectionProps {
    openAddModalSignal?: number
}

let cachedFacilityCategories: RoomFacilityCategory[] | null = null

export default function FacilityCategorySection({
    openAddModalSignal,
}: FacilityCategorySectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<RoomFacilityCategory[]>(() => cachedFacilityCategories ?? [])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<RoomFacilityCategory | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedFacilityCategories === null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 5

    const updateFacilityCategories = useCallback((updater: (previous: RoomFacilityCategory[]) => RoomFacilityCategory[]) => {
        setValues((previous) => {
            const nextCategories = updater(previous)
            cachedFacilityCategories = nextCategories
            return nextCategories
        })
    }, [])

    useEffect(() => {
        if (cachedFacilityCategories) {
            setValues([...cachedFacilityCategories])
            setIsLoading(false)
            return
        }

        let isMounted = true

        const loadFacilityCategories = async () => {
            setIsLoading(true)
            try {
                const categories = await getRoomFacilityCategories()
                if (!isMounted) return

                cachedFacilityCategories = categories
                setValues(categories)
            } catch (error) {
                console.error("Failed to fetch facility categories:", error)
                toast.error("Failed to load facility categories")
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadFacilityCategories()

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
        updateFacilityCategories((currentValues) => currentValues.filter((value) => value.id !== id))

        try {
            await deleteRoomFacilityCategory(id)
            toast.success("Facility category moved to trash")
        } catch (error) {
            console.error("Failed to delete facility category:", error)
            cachedFacilityCategories = previousValues
            setValues(previousValues)
            toast.error("Failed to delete facility category")
        }
    }

    const handleAddValue = async (newvalues: { name: string }) => {
        try {
            const created = await createRoomFacilityCategory({
                name: newvalues.name,
            })
            updateFacilityCategories((previous) => [created, ...previous])
            toast.success("Facility category created successfully")
        } catch (error) {
            console.error("Failed to create facility category:", error)
            toast.error("Failed to create facility category")
        }
    }

    const handleUpdatevalue = async (id: string, values: { name: string }) => {
        const numericId = Number(id)

        try {
            const updated = await updateRoomFacilityCategory(numericId, {
                name: values.name,
            })

            updateFacilityCategories((previous) =>
                previous.map((value) =>
                    value.id === numericId ? updated : value,
                ),
            )
            toast.success("Facility category updated successfully")
        } catch (error) {
            console.error("Failed to update facility category:", error)
            toast.error("Failed to update facility category")
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading facility categories...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <FacilityCategoryTable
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

            <FacilityCategoryAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ? { id: String(selectedValue.id), name: selectedValue.name, slug: selectedValue.slug } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}
