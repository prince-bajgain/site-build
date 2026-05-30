"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Plus, RefreshCw } from "lucide-react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import { Button } from "@/components/ui/button"
import { useRoomFacilityCategories } from "@/hooks/client/website-builder/use-room-facility-categories"
import {
    createRoomFacilityCategory,
    deleteRoomFacilityCategory,
    updateRoomFacilityCategory,
    type RoomFacilityCategory,
} from "@/services/client/website-builder/room-facility-category.api"

interface RoomSuitesSectionProps {
    openAddModalSignal?: number
}

export default function RoomSuitesSection({ openAddModalSignal }: RoomSuitesSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [modalOpen, setModalOpen] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)

    const { categories, isLoading, refetch } = useRoomFacilityCategories(true)

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const itemsPerPage = 8
    const totalPages = Math.max(1, Math.ceil(categories.length / itemsPerPage))

    const paginatedCategories = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return categories.slice(start, start + itemsPerPage)
    }, [categories, currentPage])

    const handleRefresh = async () => {
        await refetch()
    }

    const handleAddCategory = async (name: string) => {
        setIsSaving(true)
        try {
            await createRoomFacilityCategory({ name })
            await refetch()
            toast.success("Room category added successfully")
        } catch (error) {
            console.error("Failed to create room category:", error)
            toast.error("Failed to create room category")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateCategory = async (slug: string, name: string) => {
        setIsSaving(true)
        try {
            await updateRoomFacilityCategory(slug, { name })
            await refetch()
            toast.success("Room category updated successfully")
        } catch (error) {
            console.error("Failed to update room category:", error)
            toast.error("Failed to update room category")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleDeleteCategory = async (slug: string) => {
        setIsSaving(true)
        try {
            await deleteRoomFacilityCategory(slug)
            await refetch()
            toast.success("Room category deleted successfully")
        } catch (error) {
            console.error("Failed to delete room category:", error)
            toast.error("Failed to delete room category")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <>
            <div className="mx-4 mt-4 flex items-center justify-between gap-3 rounded-sm border border-border bg-background px-4 py-3">
                <div>
                    <h3 className="text-sm font-semibold text-foreground">Rooms & Suites Types</h3>
                    <p className="text-xs text-muted-foreground">
                        Manage room categories for the home section.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button type="button" variant="outline" className="gap-2" onClick={handleRefresh} disabled={isLoading}>
                        <RefreshCw className="h-4 w-4" />
                        Refresh
                    </Button>
                    <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="inline-flex items-center gap-2 rounded-sm bg-primary-6 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
                    >
                        <Plus className="h-4 w-4" />
                        Add New Room Category
                    </button>
                </div>
            </div>

            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                {isLoading ? (
                    <div className="p-6 text-center text-sm text-muted-foreground">Loading room categories...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full table-fixed">
                            <thead className="bg-muted/30">
                                <tr>
                                    <th className="h-11 px-4 text-left text-sm font-medium text-muted-foreground">Room Category</th>
                                    <th className="h-11 px-4 text-left text-sm font-medium text-muted-foreground">Slug</th>
                                    <th className="h-11 px-4 text-left text-sm font-medium text-muted-foreground">Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedCategories.map((category: RoomFacilityCategory) => (
                                    <tr key={category.id} className="border-t border-border">
                                        <td className="px-4 py-4 text-sm font-medium text-foreground">{category.name}</td>
                                        <td className="px-4 py-4 text-sm text-muted-foreground">{category.slug}</td>
                                        <td className="px-4 py-4 text-sm text-muted-foreground">
                                            {new Date(category.created_at).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                </div>
            </div>
        </>
    )
}
