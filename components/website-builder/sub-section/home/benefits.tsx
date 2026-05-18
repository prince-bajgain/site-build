"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import BenefitAddModal from "@/components/website-builder/modals/home-modal/benefit-add"
import BenefitsTable from "@/components/website-builder/builders/home-builder/benefits-table"
import { Benefits } from "@/lib/website-builder/benefits"
import {
    BenefitApiItem,
    createBenefit,
    deleteBenefit,
    getBenefitById,
    getBenefits,
    updateBenefit,
} from "@/services/client/website-builder/benefits.api"

type ModalMode = "add" | "view" | "edit"

interface BenefitsSectionProps {
    openAddModalSignal?: number
}

let cachedBenefits: Benefits[] | null = null

const mapBenefit = (item: BenefitApiItem): Benefits => ({
    id: String(item.id),
    title: item.name,
    description: item.description,
    visibleOnSite: item.is_visible,
})

export default function BenefitsSection({ openAddModalSignal }: BenefitsSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [benefits, setBenefits] = useState<Benefits[]>(() => cachedBenefits ?? [])
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedBenefit, setSelectedBenefit] = useState<Benefits | null>(null)
    const [isLoading, setIsLoading] = useState(() => cachedBenefits === null)
    const [isSaving, setIsSaving] = useState(false)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(benefits.length / itemsPerPage))

    const updateBenefits = useCallback((updater: (previous: Benefits[]) => Benefits[]) => {
        setBenefits((previous) => {
            const nextBenefits = updater(previous)
            cachedBenefits = nextBenefits
            return nextBenefits
        })
    }, [])

    useEffect(() => {
        if (cachedBenefits) {
            setBenefits([...cachedBenefits])
            setIsLoading(false)
            return
        }

        let mounted = true

        const loadBenefits = async () => {
            setIsLoading(true)
            try {
                const data = await getBenefits()
                const mappedBenefits = data.map(mapBenefit)
                if (!mounted) return

                cachedBenefits = mappedBenefits
                setBenefits(mappedBenefits)
            } catch (error) {
                console.error("Failed to load benefits:", error)
                toast.error("Failed to load benefits")
            } finally {
                if (mounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadBenefits()

        return () => {
            mounted = false
        }
    }, [])

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedBenefit(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const paginatedBenefits = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return benefits.slice(start, start + itemsPerPage)
    }, [benefits, currentPage])

    const toggleVisibility = async (id: string) => {
        const current = benefits.find((item) => item.id === id)
        if (!current) return

        const nextVisible = !current.visibleOnSite

        updateBenefits((prev) =>
            prev.map((benefit) =>
                benefit.id === id
                    ? { ...benefit, visibleOnSite: nextVisible }
                    : benefit
            )
        )

        try {
            const updated = await updateBenefit(id, {
                is_visible: nextVisible,
            })
            updateBenefits((prev) => prev.map((benefit) => (benefit.id === id ? mapBenefit(updated) : benefit)))
            toast.success("Benefit visibility updated")
        } catch (error) {
            console.error("Failed to update benefit visibility:", error)
            updateBenefits((prev) =>
                prev.map((benefit) =>
                    benefit.id === id ? { ...benefit, visibleOnSite: current.visibleOnSite } : benefit,
                ),
            )
            toast.error("Failed to update benefit visibility")
        }
    }

    const handleViewDetails = async (id: string) => {
        try {
            const benefit = await getBenefitById(id)
            setSelectedBenefit(mapBenefit(benefit))
            setModalMode("view")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load benefit details:", error)
            toast.error("Failed to load benefit details")
        }
    }

    const handleEditDetails = async (id: string) => {
        try {
            const benefit = await getBenefitById(id)
            setSelectedBenefit(mapBenefit(benefit))
            setModalMode("edit")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to load benefit for editing:", error)
            toast.error("Failed to load benefit for editing")
        }
    }

    const handleMoveToTrash = async (id: string) => {
        try {
            await deleteBenefit(id)
            updateBenefits((prev) => prev.filter((benefit) => benefit.id !== id))
            toast.success("Benefit deleted successfully")
        } catch (error) {
            console.error("Failed to delete benefit:", error)
            toast.error("Failed to delete benefit")
        }
    }

    const handleAddBenefit = async (values: { title: string; description: string }) => {
        setIsSaving(true)
        try {
            const created = await createBenefit({
                name: values.title,
                description: values.description,
                is_visible: true,
            })
            updateBenefits((prev) => [mapBenefit(created), ...prev])
            toast.success("Benefit created successfully")
        } catch (error) {
            console.error("Failed to create benefit:", error)
            toast.error("Failed to create benefit")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateBenefit = async (id: string, values: { title: string; description: string }) => {
        setIsSaving(true)
        try {
            const updated = await updateBenefit(id, {
                name: values.title,
                description: values.description,
            })
            updateBenefits((prev) => prev.map((benefit) => (benefit.id === id ? mapBenefit(updated) : benefit)))
            toast.success("Benefit updated successfully")
        } catch (error) {
            console.error("Failed to update benefit:", error)
            toast.error("Failed to update benefit")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading benefits...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <BenefitsTable
                    benefits={paginatedBenefits}
                    onToggleVisibility={toggleVisibility}
                    onViewDetails={handleViewDetails}
                    onEditDetails={handleEditDetails}
                    onMoveToTrash={handleMoveToTrash}
                />

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <BenefitAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                benefit={selectedBenefit ? { ...selectedBenefit } : undefined}
                onAdd={handleAddBenefit}
                onUpdate={handleUpdateBenefit}
                isSaving={isSaving}
            />
        </>
    )
}