"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import BenefitAddModal from "@/components/website-builder/modals/home-modal/benefit-add"
import BenefitsTable from "@/components/website-builder/builders/home-builder/benefits-table"
import { Benefits, INITIAL_BENEFITS } from "@/lib/website-builder/benefits"

type ModalMode = "add" | "view" | "edit"

export default function BenefitsSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [benefits, setBenefits] = useState(INITIAL_BENEFITS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedBenefit, setSelectedBenefit] = useState<Benefits | null>(null)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(benefits.length / itemsPerPage))

    const paginatedBenefits = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return benefits.slice(start, start + itemsPerPage)
    }, [benefits, currentPage])

    const toggleVisibility = (id: string) => {
        setBenefits((prev) =>
            prev.map((benefit) =>
                benefit.id === id
                    ? { ...benefit, visibleOnSite: !benefit.visibleOnSite }
                    : benefit
            )
        )
    }

    // const handleAddNew = () => {
    //     setModalMode("add")
    //     setSelectedBenefit(null)
    //     setModalOpen(true)
    // }

    const handleViewDetails = (id: string) => {
        const benefit = benefits.find((b) => b.id === id)
        if (benefit) {
            setSelectedBenefit(benefit)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const benefit = benefits.find((b) => b.id === id)
        if (benefit) {
            setSelectedBenefit(benefit)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleAddBenefit = (values: { title: string; description: string }) => {
        const newBenefit: Benefits = {
            id: String(benefits.length + 1),
            title: values.title,
            description: values.description,
            visibleOnSite: true,
        }
        setBenefits((prev) => [...prev, newBenefit])
    }

    const handleUpdateBenefit = (id: string, values: { title: string; description: string }) => {
        setBenefits((prev) =>
            prev.map((benefit) =>
                benefit.id === id
                    ? { ...benefit, title: values.title, description: values.description }
                    : benefit
            )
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
            />
        </>
    )
}