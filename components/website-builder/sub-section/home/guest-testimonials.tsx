"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import TestimonialAddModal from "@/components/website-builder/modals/home-modal/testimonial-add"
import TestimonialsTable from "@/components/website-builder/builders/home-builder/testimonial-table"
import { Testimonial } from "@/lib/website-builder/testimonial"
import { appendCompressedImage } from "@/lib/image-upload"
import apiClient from "@/services/axios-api-client"
import API_ENDPOINTS from "@/services/api.config"
import { IMAGE_BASE_URL } from "@/services/api.endpoint"

type ModalMode = "add" | "view" | "edit"

interface GuestTestimonialsSectionProps {
    openAddModalSignal?: number
}

let cachedTestimonials: Testimonial[] | null = null

export default function GuestTestimonialsSection({
    openAddModalSignal,
}: GuestTestimonialsSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [testimonials, setTestimonials] = useState<Testimonial[]>(() => cachedTestimonials ?? [])
    const [loading, setLoading] = useState(() => cachedTestimonials === null)
    const [isSaving, setIsSaving] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)
    const itemsPerPage = 6

    const totalPages = Math.max(1, Math.ceil(testimonials.length / itemsPerPage))

    const updateTestimonials = useCallback((updater: (previous: Testimonial[]) => Testimonial[]) => {
        setTestimonials((previous) => {
            const nextTestimonials = updater(previous)
            cachedTestimonials = nextTestimonials
            return nextTestimonials
        })
    }, [])

    const mapApiToTestimonial = useCallback((item: any): Testimonial => ({
        id: String(item.id),
        guestName: item.name,
        testimonial: item.description,
        guestPhoto: item.image
            ? item.image.startsWith("http")
                ? item.image
                : `${IMAGE_BASE_URL}${item.image}`
            : undefined,
        visibleOnSite: Boolean(item.is_visible),
    }), [])

    const paginatedTestimonials = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return testimonials.slice(start, start + itemsPerPage)
    }, [testimonials, currentPage])

    const toggleVisibility = (id: string) => {
        const target = testimonials.find((t) => t.id === id)
        if (!target) return
        const nextVisible = !target.visibleOnSite

        updateTestimonials((prev) =>
            prev.map((testimonial) =>
                testimonial.id === id
                    ? { ...testimonial, visibleOnSite: nextVisible }
                    : testimonial
            )
        )

        void (async () => {
            try {
                await apiClient.patch(`${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`, {
                    is_visible: nextVisible,
                })
                toast.success("Testimonial visibility updated")
            } catch (err) {
                // revert on error
                updateTestimonials((prev) =>
                    prev.map((testimonial) =>
                        testimonial.id === id
                            ? { ...testimonial, visibleOnSite: target.visibleOnSite }
                            : testimonial
                    )
                )
                toast.error("Failed to update testimonial visibility")
            }
        })()
    }

    useEffect(() => {
        if (cachedTestimonials) {
            setTestimonials([...cachedTestimonials])
            setLoading(false)
            return
        }

        let mounted = true
        const fetchTestimonials = async () => {
            setLoading(true)
            try {
                const res = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE)
                const data = res.data as any[]
                const mapped: Testimonial[] = data.map(mapApiToTestimonial)
                if (mounted) {
                    cachedTestimonials = mapped
                    setTestimonials(mapped)
                }
            } catch (err) {
                toast.error("Failed to load testimonials")
            } finally {
                if (mounted) setLoading(false)
            }
        }

        fetchTestimonials()
        return () => {
            mounted = false
        }
    }, [mapApiToTestimonial])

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
        void (async () => {
            try {
                await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`)
                updateTestimonials((prev) => prev.filter((item) => item.id !== id))
                toast.success("Testimonial deleted successfully")
            } catch (err) {
                toast.error("Failed to delete testimonial")
            }
        })()
    }

    const handleAddTestimonial = async (values: {
        guestName: string
        testimonial: string
        guestPhoto?: File | null
    }) => {
        setIsSaving(true)
        try {
            const formData = new FormData()
            formData.append("name", values.guestName)
            formData.append("description", values.testimonial)
            formData.append("is_visible", "True")
            await appendCompressedImage(formData, "image", values.guestPhoto)

            const res = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            })
            const created: Testimonial = mapApiToTestimonial(res.data)
            updateTestimonials((prev) => [created, ...prev])
            toast.success("Testimonial created successfully")
        } catch (err) {
            toast.error("Failed to create testimonial")
            throw err
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateTestimonial = async (
        id: string,
        values: { guestName: string; testimonial: string; guestPhoto?: File | null }
    ) => {
        setIsSaving(true)
        try {
            const formData = new FormData()
            formData.append("name", values.guestName)
            formData.append("description", values.testimonial)
            await appendCompressedImage(formData, "image", values.guestPhoto)

            const res = await apiClient.patch(`${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            })
            const updated: Testimonial = mapApiToTestimonial(res.data)
            updateTestimonials((prev) => prev.map((it) => (it.id === id ? updated : it)))
            toast.success("Testimonial updated successfully")
        } catch (err) {
            toast.error("Failed to update testimonial")
            throw err
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                {loading ? (
                    <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                        Loading testimonials...
                    </div>
                ) : (
                    <TestimonialsTable
                        testimonials={paginatedTestimonials}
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

            <TestimonialAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                testimonial={selectedTestimonial ? { ...selectedTestimonial } : undefined}
                onAdd={handleAddTestimonial}
                onUpdate={handleUpdateTestimonial}
                isSaving={isSaving}
            />
        </>
    )
}