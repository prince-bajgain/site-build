"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import AwardsTable from "@/components/website-builder/builder-home/awards-table"
import { INITIAL_AWARDS } from "@/constants/website-builder/awards"

export default function AwardsRecognitionSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [awards, setAwards] = useState(INITIAL_AWARDS)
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

    return (
        <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
            <AwardsTable awards={paginatedAwards} onToggleVisibility={toggleVisibility} />

            <div className="flex items-center justify-center border-t border-border py-3">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    )
}