"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import FacilityAddModal from "@/components/website-builder/modals/facility-modal/facility-modal"
import FacilityTable from "@/components/website-builder/builders/facility-builder/facility-table"
import { Facility,FACILITY_MEMBERS } from "@/lib/website-builder/facility-value"

type ModalMode = "add" | "view" | "edit"
            
export default function FacilityValueSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState(FACILITY_MEMBERS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Facility | null>(null)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(values.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return values.slice(start, start + itemsPerPage)
    }, [values, currentPage])

    const toggleVisibility = (id: string) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, available: !value.visibleOnSite }
                    : value
            )
        )
    }

    // const handleAddNew = () => {
    //     setModalMode("add")
    //     setSelectedvalue(null)
    //     setModalOpen(true)
    // }

    const handleViewDetails = (id: string) => {
        const value = values.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const value = values.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleAddValue = (newvalues: { facility_name: string; description: string, }) => {
        const newValue: Facility= {
            id: String(values.length + 1),
            Name: newvalues.facility_name,
            description: newvalues.description,
            visibleOnSite: true,
        }
        setValues((prev) => [...prev, newValue])
    }


    const handleUpdatevalue = (id: string, values: { facility_name: string; description: string, }) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, Name: values.facility_name, description: values.description }
                    : value
            )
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
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}