"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import FacilityAddModal from "@/components/website-builder/modals/facility-modal/facility-modal"
import FacilityTable from "@/components/website-builder/builders/facility-builder/facility-table"
import type { Facility } from "@/schema/public/facilities"
import {
    createFacility,
    deleteFacility,
    getFacilities,
    getFacilityById,
    updateFacility,
} from "@/services/client/website-builder/facilities.api"

type ModalMode = "add" | "view" | "edit"

interface FacilityValueSectionProps {
    openAddModalSignal?: number
}

let cachedFacilities: Facility[] | null = null

export default function FacilityValueSection({
    openAddModalSignal,
}: FacilityValueSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<Facility[]>(() => cachedFacilities ?? [])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Facility | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedFacilities === null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 5

    const updateFacilities = useCallback((updater: (previous: Facility[]) => Facility[]) => {
        setValues((previous) => {
            const nextFacilities = updater(previous)
            cachedFacilities = nextFacilities
            return nextFacilities
        })
    }, [])

    useEffect(() => {
        if (cachedFacilities) {
            setValues([...cachedFacilities])
            setIsLoading(false)
            return
        }

        let isMounted = true

        const loadFacilities = async () => {
            setIsLoading(true)
            try {
                const facilities = await getFacilities()
                if (!isMounted) return

                cachedFacilities = facilities
                setValues(facilities)
            } catch (error) {
                console.error("Failed to fetch facilities:", error)
                toast.error("Failed to load facilities")
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadFacilities()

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
        const current = values.find((value) => value.id === id)
        if (!current) return

        const nextIsVisible = !current.is_visible

        updateFacilities((previous) =>
            previous.map((value) =>
                value.id === id ? { ...value, is_visible: nextIsVisible } : value,
            ),
        )

        try {
            const updated = await updateFacility(id, { is_visible: nextIsVisible })
            updateFacilities((previous) =>
                previous.map((value) => (value.id === id ? updated : value)),
            )
            toast.success("Facility visibility updated")
        } catch (error) {
            console.error("Failed to update visibility:", error)
            updateFacilities((previous) =>
                previous.map((value) =>
                    value.id === id ? { ...value, is_visible: current.is_visible } : value,
                ),
            )
            toast.error("Failed to update facility visibility")
        }
    }

    const handleViewDetails = (id: number) => {
        void (async () => {
            try {
                const value = await getFacilityById(id)
                setSelectedValue(value)
                setModalMode("view")
                setModalOpen(true)
            } catch (error) {
                console.error("Failed to fetch facility:", error)
                toast.error("Failed to load facility details")
            }
        })()
    }

    const handleEditDetails = (id: number) => {
        void (async () => {
            try {
                const value = await getFacilityById(id)
                setSelectedValue(value)
                setModalMode("edit")
                setModalOpen(true)
            } catch (error) {
                console.error("Failed to fetch facility:", error)
                toast.error("Failed to load facility details")
            }
        })()
    }

    const handleMoveToTrash = async (id: number) => {
        const previousValues = values
        updateFacilities((currentValues) => currentValues.filter((value) => value.id !== id))

        try {
            await deleteFacility(id)
            toast.success("Facility moved to trash")
        } catch (error) {
            console.error("Failed to delete facility:", error)
            cachedFacilities = previousValues
            setValues(previousValues)
            toast.error("Failed to delete facility")
        }
    }

    const handleAddValue = async (newvalues: { name: string; description: string; image?: File | null }) => {
        if (!newvalues.image) {
            toast.error("Please upload facility image")
            return
        }

        try {
            const created = await createFacility({
                name: newvalues.name,
                description: newvalues.description,
                image: newvalues.image,
                is_visible: true,
            })
            updateFacilities((previous) => [created, ...previous])
            toast.success("Facility created successfully")
        } catch (error) {
            console.error("Failed to create facility:", error)
            toast.error("Failed to create facility")
        }
    }

    const handleUpdatevalue = async (id: string, values: { name: string; description: string; image?: File | null }) => {
        const numericId = Number(id)

        try {
            const updated = await updateFacility(numericId, {
                name: values.name,
                description: values.description,
                image: values.image,
            })

            updateFacilities((previous) =>
                previous.map((value) =>
                    value.id === numericId ? updated : value,
                ),
            )
            toast.success("Facility updated successfully")
        } catch (error) {
            console.error("Failed to update facility:", error)
            toast.error("Failed to update facility")
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading facilities...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <FacilityTable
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

            <FacilityAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ? { id: String(selectedValue.id), name: selectedValue.name, description: selectedValue.description, imageUrl: selectedValue.image } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}