"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import AwardAddModal from "@/components/website-builder/modals/home-modal/award-add"
import AwardsTable from "@/components/website-builder/builders/home-builder/awards-table"
import { Award, INITIAL_AWARDS } from "@/lib/website-builder/awards"
import {
    createAwardRecognition,
    deleteAwardRecognition,
    getAwardRecognitionById,
    getAwardsRecognition,
    updateAwardRecognition,
} from "@/services/client/website-builder/awards-recognition.api"
import type { AwardApiItem } from "@/schema/public/awards"

type ModalMode = "add" | "view" | "edit"

type AwardsRecognitionSectionProps = {
    openAddModalSignal?: number
}

let cachedAwards: Award[] | null = null

const mapAward = (item: AwardApiItem): Award => ({
    id: String(item.id),
    title: item.title,
    description: item.description || "",
    visibleOnSite: item.is_visible,
    image: item.image ?? null,
})

export default function AwardsRecognitionSection({ openAddModalSignal }: AwardsRecognitionSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [awards, setAwards] = useState<Award[]>(() => cachedAwards ?? INITIAL_AWARDS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedAward, setSelectedAward] = useState<Award | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedAwards === null)
    const [isSaving, setIsSaving] = useState(false)
    const previousOpenAddModalSignal = useRef<number | undefined>(undefined)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(awards.length / itemsPerPage))

    const updateAwards = useCallback((updater: (previous: Award[]) => Award[]) => {
        setAwards((previous) => {
            const nextAwards = updater(previous)
            cachedAwards = nextAwards
            return nextAwards
        })
    }, [])

    const loadAwards = useCallback(async () => {
        if (cachedAwards) {
            setAwards([...cachedAwards])
            setIsLoading(false)
            return
        }

        setIsLoading(true)
        try {
            const data = await getAwardsRecognition()
            const mappedAwards = data.map(mapAward)
            cachedAwards = mappedAwards
            setAwards(mappedAwards)
            setCurrentPage((page) => Math.min(page, Math.max(1, Math.ceil(mappedAwards.length / itemsPerPage))))
        } catch (error) {
            console.error("Failed to load awards recognition:", error)
            toast.error("Failed to load awards recognition")
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void loadAwards()
    }, [loadAwards])

    useEffect(() => {
        if (openAddModalSignal === undefined) return

        const previousSignal = previousOpenAddModalSignal.current
        previousOpenAddModalSignal.current = openAddModalSignal

        if (previousSignal === undefined || openAddModalSignal === previousSignal) return

        setSelectedAward(null)
        setModalMode("add")
        setModalOpen(true)
    }, [openAddModalSignal])

    const paginatedAwards = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return awards.slice(start, start + itemsPerPage)
    }, [awards, currentPage])

    const toggleVisibility = async (id: string) => {
        const award = awards.find((item) => item.id === id)
        if (!award) return

        const nextVisible = !award.visibleOnSite

        updateAwards((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, visibleOnSite: nextVisible }
                    : item
            )
        )

        try {
            await updateAwardRecognition(id, {
                is_visible: nextVisible,
            })
            toast.success("Award visibility updated")
        } catch (error) {
            console.error("Failed to update award visibility:", error)
            updateAwards((previous) =>
                previous.map((item) =>
                    item.id === id
                        ? { ...item, visibleOnSite: award.visibleOnSite }
                        : item
                )
            )
            toast.error("Failed to update award visibility")
        }
    }

    const handleViewDetails = async (id: string) => {
        try {
            const award = await getAwardRecognitionById(id)
            setSelectedAward(mapAward(award))
            setModalMode("view")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load award details:", error)
            toast.error("Failed to load award details")
        }
    }

    const handleEditDetails = async (id: string) => {
        try {
            const award = await getAwardRecognitionById(id)
            setSelectedAward(mapAward(award))
            setModalMode("edit")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load award for editing:", error)
            toast.error("Failed to load award for editing")
        }
    }

    const handleAddAward = async (values: { title: string; description: string; image?: File | null }) => {
        setIsSaving(true)
        try {
            const created = await createAwardRecognition({
                title: values.title,
                description: values.description,
                image: values.image,
                is_visible: true,
            })
            updateAwards((previous) => [...previous, mapAward(created)])
            toast.success("Award created successfully")
        } catch (error) {
            console.error("Failed to create award:", error)
            toast.error("Failed to create award")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateAward = async (id: string, values: { title: string; description: string; image?: File | null }) => {
        setIsSaving(true)
        try {
            const updated = await updateAwardRecognition(id, {
                title: values.title,
                description: values.description,
                image: values.image,
            })
            updateAwards((previous) =>
                previous.map((award) =>
                    award.id === id
                        ? mapAward(updated)
                        : award
                )
            )
            toast.success("Award updated successfully")
        } catch (error) {
            console.error("Failed to update award:", error)
            toast.error("Failed to update award")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleMoveToTrash = async (id: string) => {
        try {
            await deleteAwardRecognition(id)
            updateAwards((previous) => previous.filter((award) => award.id !== id))
            toast.success("Award deleted successfully")
        } catch (error) {
            console.error("Failed to delete award:", error)
            toast.error("Failed to delete award")
        }
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                {isLoading ? (
                    <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                        Loading awards...
                    </div>
                ) : (
                    <AwardsTable
                        awards={paginatedAwards || []}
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

            <AwardAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                award={selectedAward ? { ...selectedAward } : undefined}
                onAdd={handleAddAward}
                onUpdate={handleUpdateAward}
                isSaving={isSaving}
            />
        </>
    )
}
