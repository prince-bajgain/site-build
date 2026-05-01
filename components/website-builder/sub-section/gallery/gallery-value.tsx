"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import MenuAddModal from "@/components/website-builder/modals/restro-modal/menu-modal"
import RestroTable from "@/components/website-builder/builders/restro-builder/restro-table"
import { Gallery, INITIAL_VALUES } from "@/lib/website-builder/gallery-value"

type ModalMode = "add" | "view" | "edit"

export default function GalleryValueSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState(INITIAL_VALUES)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Gallery | null>(null)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(values.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return values.slice(start, start + itemsPerPage)
    }, [values, currentPage])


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

    const handleAddValue = (newvalues: { gallery_name: string; categories: string[] }) => {
        const newValue: Gallery= {
            id: String(values.length + 1),
            gallery_name: newvalues.gallery_name,
            categories: newvalues.categories,
        }
        setValues((prev) => [...prev, newValue])
    }


    const handleUpdatevalue = (id: string, values: { gallery_name: string; categories: string[] }) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, dish_name: values.gallery_name, categories: values.categories }
                    : value
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <RestroTable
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

            <MenuAddModal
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