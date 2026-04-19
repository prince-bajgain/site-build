"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import ValueAddModal from "@/components/website-builder/modals/about-modal/value-add"
import ValuesTable from "@/components/website-builder/builders/about-builder/values-table"
import { Value, INITIAL_VALUES } from "@/lib/website-builder/values"

type ModalMode = "add" | "view" | "edit"

export default function AboutValuesSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState(INITIAL_VALUES)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Value | null>(null)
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
                    ? { ...value, visibleOnSite: !value.visibleOnSite }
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

    const handleAddValue = (newvalues: { title: string; description: string }) => {
        const newValue: Value= {
            id: String(values.length + 1),
            title: newvalues.title,
            description: newvalues.description,
            visibleOnSite: true,
        }
        setValues((prev) => [...prev, newValue])
    }


    const handleUpdatevalue = (id: string, values: { title: string; description: string }) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, title: values.title, description: values.description }
                    : value
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <ValuesTable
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

            <ValueAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                value={selectedValue ? { ...selectedValue } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}