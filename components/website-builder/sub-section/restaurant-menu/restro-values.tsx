"use client"

import { useMemo, useState, useEffect } from "react"

import Pagination from "@/components/common/pagination"
import MenuAddModal from "@/components/website-builder/modals/restro-modal/menu-modal"
import CategoryModal from "@/components/website-builder/modals/restro-modal/category-modal"
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"
import { MenuPanel } from "@/components/website-builder/builders/restro-builder/restro-menu"
import { useRestaurantMenuItems } from "@/hooks/client/website-builder/use-restaurant-menu-items"

type ModalMode = "add" | "view" | "edit"

interface Props {
    searchQuery?: string
    vegFilter?: "all" | "veg" | "non-veg"
    onVegFilterChange?: (value: "all" | "veg" | "non-veg") => void
}

export default function RestroMenuSection({ searchQuery: initialSearchQuery = "", vegFilter: externalVegFilter, onVegFilterChange }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedItem, setSelectedItem] = useState<any | null>(null)
    const [searchQuery, setSearchQuery] = useState(initialSearchQuery)
    const [vegFilter, setVegFilter] = useState<"all" | "veg" | "non-veg">(externalVegFilter ?? "all")
    const [activeCategory, setActiveCategory] = useState<string>("All")
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
    const [deleteItemId, setDeleteItemId] = useState<number | null>(null)
    const [deleteItemName, setDeleteItemName] = useState("")
    const itemsPerPage = 5

    useEffect(() => {
        setSearchQuery(initialSearchQuery)
    }, [initialSearchQuery])

    useEffect(() => {
        if (externalVegFilter !== undefined) setVegFilter(externalVegFilter)
    }, [externalVegFilter])

    const { items, categories, isLoading, isSaving, addMenuItem, updateMenuItem, removeMenuItem, toggleItemVisibility, getCategoryName, refetch } = useRestaurantMenuItems(true)

    const filtered = useMemo(() => {
        let result = items

        // Search filter
        const q = searchQuery.trim().toLowerCase()
        if (q) {
            result = result.filter((item) => item.name.toLowerCase().includes(q))
        }

        // Veg/Non-veg filter
        if (vegFilter === "veg") {
            result = result.filter((item) => item.type === "veg")
        } else if (vegFilter === "non-veg") {
            result = result.filter((item) => item.type === "non-veg")
        }

        // Category filter
        if (activeCategory && activeCategory !== "All") {
            result = result.filter((item) => getCategoryName(item.category) === activeCategory)
        }

        return result
    }, [items, searchQuery, vegFilter, activeCategory, categories, getCategoryName])

    const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage))

    const paginatedItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return filtered.slice(start, start + itemsPerPage)
    }, [filtered, currentPage])

    // Reset to page 1 whenever the filtered set shrinks below the current page
    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(1)
        }
    }, [totalPages, currentPage])

    const handleViewDetails = (id: number) => {
        const item = items.find((a) => a.id === id)
        if (item) {
            setSelectedItem(item)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: number) => {
        const item = items.find((a) => a.id === id)
        if (item) {
            setSelectedItem(item)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleDeleteDetails = (id: number) => {
        const item = items.find((a) => a.id === id)
        if (item) {
            setDeleteItemId(item.id)
            setDeleteItemName(item.name)
        }
    }

    const confirmDelete = async () => {
        if (deleteItemId === null) return
        try {
            await removeMenuItem(deleteItemId)
            setDeleteItemId(null)
            setDeleteItemName("")
        } catch (error) {
            console.error("Failed to delete menu item:", error)
        }
    }

    const handleAddDish = () => {
        setSelectedItem(null)
        setModalMode("add")
        setModalOpen(true)
    }

    const handleAddValue = async (newValues: { name: string; price: number; type: string; category: number }) => {
        try {
            await addMenuItem(newValues)
        } catch (error) {
            console.error("Failed to add menu item:", error)
        }
    }

    const handleUpdatevalue = async (id: number, values: { name: string; price: number; type: string; category: number }) => {
        try {
            await updateMenuItem(id, values as any)
        } catch (error) {
            console.error("Failed to update menu item:", error)
        }
    }

    const handleToggleVisibility = async (idStr: string) => {
        const id = parseInt(idStr)
        const item = items.find((i) => i.id === id)
        if (item) {
            try {
                await toggleItemVisibility(id, !item.is_visible)
            } catch (error) {
                console.error("Failed to toggle visibility:", error)
            }
        }
    }

    const rows = paginatedItems.map((item) => ({
        id: String(item.id),
        dishName: item.name,
        price: item.price.toString(),
        types: item.type,
        available: item.is_visible,
        category: getCategoryName(item.category),
    }))

    // Only show the full-page loader on the very first load when there's no
    // cached data yet. Subsequent background refetches (from TanStack Query's
    // staleTime/invalidation) keep the existing rows visible instead of
    // blanking the whole panel.
    if (isLoading && items.length === 0) {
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
                <MenuPanel
                    rows={rows}
                    categories={categories.map((c) => c.name)}
                    activeCategory={activeCategory}
                    onCategoryChange={(cat) => setActiveCategory(cat)}
                    vegFilter={vegFilter}
                    onVegFilterChange={(v) => setVegFilter(v)}
                    onViewDetails={(id) => handleViewDetails(parseInt(id))}
                    onEditDetails={(id) => handleEditDetails(parseInt(id))}
                    onDeleteDetails={(id) => handleDeleteDetails(parseInt(id))}
                    onToggleVisibility={handleToggleVisibility}
                />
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
                value={selectedItem ? {
                    id: selectedItem.id,
                    name: selectedItem.name,
                    price: selectedItem.price,
                    type: selectedItem.type,
                    category: selectedItem.category,
                    is_visible: selectedItem.is_visible,
                } : undefined}
                onAdd={handleAddValue}
                onUpdate={handleUpdatevalue}
            />

            <CategoryModal
                open={isCategoryModalOpen}
                onOpenChange={setIsCategoryModalOpen}
            />

            <ConfirmDeleteDialog
                open={deleteItemId !== null}
                itemName={deleteItemName || "this dish"}
                onClose={() => {
                    setDeleteItemId(null)
                    setDeleteItemName("")
                }}
                onConfirm={() => {
                    void confirmDelete()
                }}
            />
        </>
    )
}