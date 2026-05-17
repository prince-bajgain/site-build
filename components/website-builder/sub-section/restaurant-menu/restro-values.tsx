"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import MenuAddModal from "@/components/website-builder/modals/restro-modal/menu-modal"
import { menuRows } from "@/lib/client/restro/restro.data"
import { MenuPanel } from "@/components/website-builder/builders/restro-builder/restro-menu"
import { useRestaurantMenuItems } from "@/hooks/client/website-builder/use-restaurant-menu-items"

type ModalMode = "add" | "view" | "edit"

interface Props {
    searchQuery?: string
}

export default function RestroMenuSection({ searchQuery }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedValue, setSelectedValue] = useState<any | null>(null)
    const itemsPerPage = 5
    const { items, isLoading, isSaving, addMenuItem, updateMenuItem, removeMenuItem, toggleItemVisibility } = useRestaurantMenuItems(true)

    const filtered = useMemo(() => {
        const q = (searchQuery || "").trim().toLowerCase()
        if (!q) return items
        return items.filter((v) => v.dish_name.toLowerCase().includes(q))
    }, [items, searchQuery])

    const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))

    const paginatedValues = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filtered.slice(start, start + itemsPerPage)
    }, [filtered, currentPage])

    const handleViewDetails = (id: number) => {
        const value = items.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: number) => {
        const value = items.find((a) => a.id === id)
        if (value) {
            setSelectedValue(value)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleAddValue = async (newValues: { dish_name: string; price: string; types: string[]; categories: string[] }) => {
        try {
            await addMenuItem(newValues)
        } catch (error) {
            console.error("Failed to add menu item:", error)
        }
    }

    const handleUpdatevalue = async (id: string, values: { dish_name: string; price: string; types: string[]; categories: string[] }) => {
        try {
            await updateMenuItem(Number(id), values as any)
        } catch (error) {
            console.error("Failed to update menu item:", error)
        }
    }

    const rows = paginatedValues.map((v) => ({
        id: String(v.id),
        dishName: v.dish_name,
        price: v.price,
        types: v.types.join(', '),
        available: v.available,
    }))

    if (isLoading) {
        return (
            <div className="mx-4 my-4 overflow-hidden border border-border bg-background">
                <div className="flex items-center justify-center py-8">
                    <span className="text-neutral-6">Loading menu items...</span>
                </div>
            </div>
        )
    }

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
                value={selectedValue ? { 
                    id: String(selectedValue.id),
                    dish_name: selectedValue.dish_name,
                    price: selectedValue.price,
                    types: selectedValue.types,
                    categories: selectedValue.categories
                } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />
        </>
    )
}