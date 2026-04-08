"use client"

import { useMemo, useState } from "react"

import Pagination from "@/components/common/pagination"
import TestimonialsTable from "@/components/website-builder/builder-home/testimonial-table"
import { INITIAL_TESTIMONIALS } from "@/lib/website-builder/testimonial"

export default function GuestTestimonialsSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS)
    const itemsPerPage = 6

    const totalPages = Math.max(1, Math.ceil(testimonials.length / itemsPerPage))

    const paginatedTestimonials = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return testimonials.slice(start, start + itemsPerPage)
    }, [testimonials, currentPage])

    const toggleVisibility = (id: string) => {
        setTestimonials((prev) =>
            prev.map((testimonial) =>
                testimonial.id === id
                    ? { ...testimonial, visibleOnSite: !testimonial.visibleOnSite }
                    : testimonial
            )
        )
    }

    return (
        <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
            <TestimonialsTable
                testimonials={paginatedTestimonials}
                onToggleVisibility={toggleVisibility}
            />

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