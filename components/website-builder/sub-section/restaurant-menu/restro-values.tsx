"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import MenuAddModal from "@/components/website-builder/modals/restro-modal/menu-modal"
import { Menu, INITIAL_VALUES } from "@/lib/website-builder/restro-menu"
import { menuRows } from "@/lib/client/restro/restro.data"
import { MenuPanel } from "@/components/website-builder/builders/restro-builder/restro-menu"

type ModalMode = "add" | "view" | "edit"

interface Props {
    searchQuery?: string
}

export default function RestroMenuSection({ searchQuery }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const [values, setValues] = useState(INITIAL_VALUES)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<Menu | null>(null)
    const itemsPerPage = 5

    const filtered = useMemo(() => {
        const q = (searchQuery || "").trim().toLowerCase()
        if (!q) return values
        return values.filter((v) => v.dish_name.toLowerCase().includes(q))
    }, [values, searchQuery])

    const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filtered.slice(start, start + itemsPerPage)
    }, [filtered, currentPage])

    const toggleVisibility = (id: string) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, available: !value.available }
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

    const handleAddValue = (newvalues: { dish_name: string; price: string, types: string[], categories: string[] }) => {
        const newValue: Menu= {
            id: String(values.length + 1),
            dish_name: newvalues.dish_name,
            price: newvalues.price,
            types: newvalues.types,
            categories: newvalues.categories,
            available: true,
        }
        setValues((prev) => [...prev, newValue])
    }


    const handleUpdatevalue = (id: string, values: { dish_name: string; price: string, types: string[], categories: string[] }) => {
        setValues((prev) =>
            prev.map((value) =>
                value.id === id
                    ? { ...value, dish_name: values.dish_name, price: values.price, types: values.types, categories: values.categories }
                    : value
            )
        )
    }

    const rows = paginatedValues.map((v) => ({
        id: v.id,
        dishName: v.dish_name,
        price: v.price,
        types: v.types.join(', '),
        available: v.available,
    }))

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden border border-border bg-background">
                 <MenuPanel rows={rows} />
                 <div className="flex items-center justify-center py-3">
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