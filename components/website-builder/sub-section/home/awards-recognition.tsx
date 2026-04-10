"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import AwardAddModal from "@/components/website-builder/modals/home-modal/award-add"
import AwardsTable from "@/components/website-builder/builders/home-builder/awards-table"
import { Award, INITIAL_AWARDS } from "@/lib/website-builder/awards"

type ModalMode = "add" | "view" | "edit"

export default function AwardsRecognitionSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [awards, setAwards] = useState(INITIAL_AWARDS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedAward, setSelectedAward] = useState<Award | null>(null)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(awards.length / itemsPerPage))

    const paginatedAwards = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return awards.slice(start, start + itemsPerPage)
    }, [awards, currentPage])

    const toggleVisibility = (id: string) => {
        setAwards((prev) =>
            prev.map((award) =>
                award.id === id
                    ? { ...award, visibleOnSite: !award.visibleOnSite }
                    : award
            )
        )
    }

    // const handleAddNew = () => {
    //     setModalMode("add")
    //     setSelectedAward(null)
    //     setModalOpen(true)
    // }

    const handleViewDetails = (id: string) => {
        const award = awards.find((a) => a.id === id)
        if (award) {
            setSelectedAward(award)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const award = awards.find((a) => a.id === id)
        if (award) {
            setSelectedAward(award)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleAddAward = (values: { title: string; description: string }) => {
        const newAward: Award = {
            id: String(awards.length + 1),
            title: values.title,
            description: values.description,
            visibleOnSite: true,
        }
        setAwards((prev) => [...prev, newAward])
    }

    const handleUpdateAward = (id: string, values: { title: string; description: string }) => {
        setAwards((prev) =>
            prev.map((award) =>
                award.id === id
                    ? { ...award, title: values.title, description: values.description }
                    : award
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <AwardsTable
                    awards={paginatedAwards}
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

            <AwardAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                award={selectedAward ? { ...selectedAward } : undefined}
                onAdd={handleAddAward}
                onUpdate={handleUpdateAward}
            />
        </>
    )
}