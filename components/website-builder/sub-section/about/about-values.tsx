"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import ValuesTable from "@/components/website-builder/builders/about-builder/values-table"
import ValueAddModal from "@/components/website-builder/modals/about-modal/value-add"
import { Value } from "@/lib/website-builder/values"
import {
    createCoreValue,
    deleteCoreValue,
    getCoreValueById,
    getCoreValues,
    updateCoreValue,
    type CoreValue,
} from "@/services/client/website-builder/values.api"

type ModalMode = "add" | "view" | "edit"

const itemsPerPage = 5

let cachedCoreValues: CoreValue[] | null = null

const mapCoreValueToValue = (coreValue: CoreValue): Value => ({
    id: String(coreValue.id),
    title: coreValue.name,
    description: coreValue.description,
    visibleOnSite: coreValue.is_visible,
})

interface AboutValuesSectionProps {
    openAddModalSignal?: number
    values?: any
    onAddValue?: (...args: any[]) => any
    onUpdateValue?: (...args: any[]) => any
    onDeleteValue?: (...args: any[]) => any
    onToggleVisibility?: (...args: any[]) => any
}

export default function AboutValuesSection({ openAddModalSignal }: AboutValuesSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<Value[]>([])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Value | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    const loadValues = useCallback(async () => {
        if (cachedCoreValues) {
            const mappedCachedValues = cachedCoreValues.map(mapCoreValueToValue)
            setValues(mappedCachedValues)
            setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(mappedCachedValues.length / itemsPerPage))))
            setIsLoading(false)
            return
        }

        setIsLoading(true)

        try {
            const fetchedValues = await getCoreValues()
            const mappedValues = fetchedValues.map(mapCoreValueToValue)
            cachedCoreValues = fetchedValues
            setValues(mappedValues)
            setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(mappedValues.length / itemsPerPage))))
        } catch (error) {
            console.error("Failed to load core values:", error)
            toast.error("Failed to load core values")
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void loadValues()
    }, [loadValues])

    const prevOpenAddSignalRef = useRef<number | null>(null)

    useEffect(() => {
        if (openAddModalSignal === undefined) return

        if (prevOpenAddSignalRef.current === null) {
            prevOpenAddSignalRef.current = openAddModalSignal
            return
        }

        if (openAddModalSignal !== prevOpenAddSignalRef.current) {
            setSelectedValue(null)
            setModalMode("add")
            setModalOpen(true)
            prevOpenAddSignalRef.current = openAddModalSignal
        }
    }, [openAddModalSignal])

    const totalPages = Math.max(1, Math.ceil(values.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return values.slice(start, start + itemsPerPage)
    }, [values, currentPage])

    const toggleVisibility = async (id: string) => {
        const currentValue = values.find((value) => value.id === id)
        if (!currentValue) return

        const nextVisibleOnSite = !currentValue.visibleOnSite

        setValues((previous) =>
            previous.map((value) =>
                value.id === id ? { ...value, visibleOnSite: nextVisibleOnSite } : value
            )
        )
        cachedCoreValues = cachedCoreValues?.map((value) =>
            value.id === Number(id) ? { ...value, is_visible: nextVisibleOnSite } : value
        ) ?? null

        try {
            await updateCoreValue(Number(id), {
                is_visible: nextVisibleOnSite,
            })
            toast.success("Core value visibility updated")
        } catch (error) {
            console.error("Failed to update core value visibility:", error)
            setValues((previous) =>
                previous.map((value) =>
                    value.id === id ? { ...value, visibleOnSite: currentValue.visibleOnSite } : value
                )
            )
            toast.error("Failed to update core value visibility")
        }
    }

    const handleViewDetails = async (id: string) => {
        try {
            const value = await getCoreValueById(Number(id))
            setSelectedValue(mapCoreValueToValue(value))
            setModalMode("view")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load core value details:", error)
            toast.error("Failed to load core value details")
        }
    }

    const handleEditDetails = async (id: string) => {
        try {
            const value = await getCoreValueById(Number(id))
            setSelectedValue(mapCoreValueToValue(value))
            setModalMode("edit")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load core value for editing:", error)
            toast.error("Failed to load core value details")
        }
    }

    const handleMoveToTrash = async (id: string) => {
        const previousValues = values
        setValues((currentValues) => currentValues.filter((value) => value.id !== id))
        cachedCoreValues = cachedCoreValues?.filter((value) => value.id !== Number(id)) ?? null

        try {
            await deleteCoreValue(Number(id))
            toast.success("Core value deleted successfully")
            setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil((previousValues.length - 1) / itemsPerPage))))
        } catch (error) {
            console.error("Failed to delete core value:", error)
            setValues(previousValues)
            toast.error("Failed to delete core value")
        }
    }

    const handleAddValue = async (newValues: { title: string; description: string }) => {
        setIsSaving(true)

        try {
            const createdValue = await createCoreValue({
                name: newValues.title,
                description: newValues.description,
                is_visible: true,
            })

            const mappedValue = mapCoreValueToValue(createdValue)
            setValues((previous) => [...previous, mappedValue])
            cachedCoreValues = [...(cachedCoreValues ?? []), createdValue]
            setCurrentPage(Math.max(1, Math.ceil((values.length + 1) / itemsPerPage)))
            toast.success("Core value created successfully")
            setModalOpen(false)
        } catch (error) {
            console.error("Failed to create core value:", error)
            toast.error("Failed to create core value")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateValue = async (id: string, nextValues: { title: string; description: string }) => {
        setIsSaving(true)

        try {
            const updatedValue = await updateCoreValue(Number(id), {
                name: nextValues.title,
                description: nextValues.description,
            })

            const mappedValue = mapCoreValueToValue(updatedValue)
            setValues((previous) =>
                previous.map((value) => (value.id === id ? mappedValue : value))
            )
            cachedCoreValues = cachedCoreValues?.map((value) =>
                value.id === Number(id) ? updatedValue : value
            ) ?? null
            toast.success("Core value updated successfully")
            setModalOpen(false)
        } catch (error) {
            console.error("Failed to update core value:", error)
            toast.error("Failed to update core value")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                {isLoading ? (
                    <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                        Loading core values...
                    </div>
                ) : (
                    <ValuesTable
                        values={paginatedValues}
                        onToggleVisibility={toggleVisibility}
                        onViewDetails={handleViewDetails}
                        onEditDetails={handleEditDetails}
                        onMoveToTrash={handleMoveToTrash}
                    />
                )}

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <ValueAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ? { ...selectedValue } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdateValue}
                isSaving={isSaving}
            />
        </>
    )
}