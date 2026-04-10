"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import Pagination from "@/components/common/pagination"
import TestimonialAddModal from "@/components/website-builder/modals/home-modal/testimonial-add"
import TestimonialsTable from "@/components/website-builder/builders/home-builder/testimonial-table"
import { INITIAL_TESTIMONIALS, Testimonial } from "@/lib/website-builder/testimonial"

type ModalMode = "add" | "view" | "edit"

interface GuestTestimonialsSectionProps {
    openAddModalSignal?: number
}

export default function GuestTestimonialsSection({
    openAddModalSignal,
}: GuestTestimonialsSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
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

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedTestimonial(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const handleViewDetails = (id: string) => {
        const testimonial = testimonials.find((item) => item.id === id)
        if (testimonial) {
            setSelectedTestimonial(testimonial)
            setModalMode("view")
            setModalOpen(true)
        }
    }

    const handleEditDetails = (id: string) => {
        const testimonial = testimonials.find((item) => item.id === id)
        if (testimonial) {
            setSelectedTestimonial(testimonial)
            setModalMode("edit")
            setModalOpen(true)
        }
    }

    const handleMoveToTrash = (id: string) => {
        setTestimonials((prev) => prev.filter((item) => item.id !== id))
    }

    const handleAddTestimonial = (values: {
        guestName: string
        testimonial: string
        guestPhoto?: string
    }) => {
        const newTestimonial: Testimonial = {
            id: String(testimonials.length + 1),
            guestName: values.guestName,
            testimonial: values.testimonial,
            guestPhoto: values.guestPhoto,
            visibleOnSite: true,
        }

        setTestimonials((prev) => [newTestimonial, ...prev])
    }

    const handleUpdateTestimonial = (
        id: string,
        values: { guestName: string; testimonial: string; guestPhoto?: string }
    ) => {
        setTestimonials((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        guestName: values.guestName,
                        testimonial: values.testimonial,
                        guestPhoto: values.guestPhoto,
                    }
                    : item
            )
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <TestimonialsTable
                    testimonials={paginatedTestimonials}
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

            <TestimonialAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                testimonial={selectedTestimonial ? { ...selectedTestimonial } : undefined}
                onAdd={handleAddTestimonial}
                onUpdate={handleUpdateTestimonial}
            />
        </>
    )
}