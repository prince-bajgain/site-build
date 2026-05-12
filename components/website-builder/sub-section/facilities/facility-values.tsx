"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import FacilityAddModal from "@/components/website-builder/modals/facility-modal/facility-modal"
import FacilityTable from "@/components/website-builder/builders/facility-builder/facility-table"
import type { Facility } from "@/schema/public/facilities"
import { getFacilities } from "@/services/client/website-builder/facilities.api"

type ModalMode = "add" | "view" | "edit"
            
export default function FacilityValueSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState<Facility[]>([])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Facility | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const itemsPerPage = 5

    useEffect(() => {
        let isMounted = true

        const loadFacilities = async () => {
            setIsLoading(true)
            try {
                const facilities = await getFacilities()
                if (!isMounted) return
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

    const totalPages = Math.max(1, Math.ceil(values.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return values.slice(start, start + itemsPerPage)
    }, [values, currentPage])

    const toggleVisibility = (id: number) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, is_visible: !value.is_visible }
                    : value
            )
        )
    }

    // const handleAddNew = () => {
    //     setModalMode("add")
    //     setSelectedvalue(null)
    //     setModalOpen(true)
    // }

    const handleViewDetails = (id: number) => {
        const value = values.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: number) => {
        const value = values.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleAddValue = (newvalues: { name: string; description: string }) => {
        const maxId = values.reduce((prev, value) => Math.max(prev, value.id), 0)
        const isoDate = new Date().toISOString()

        const newValue: Facility = {
            id: maxId + 1,
            name: newvalues.name,
            description: newvalues.description,
            image: "",
            is_visible: true,
            created_at: isoDate,
            updated_at: isoDate,
        }
        setValues((prev) => [...prev, newValue])
    }


    const handleUpdatevalue = (id: string, values: { name: string; description: string }) => {
        const numericId = Number(id)
        setValues((prev) =>
            prev.map((value) =>
                value.id === numericId
                    ? { ...value, name: values.name, description: values.description }
                    : value
            )
        )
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
                value={selectedValue ? { id: String(selectedValue.id), name: selectedValue.name, description: selectedValue.description } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}