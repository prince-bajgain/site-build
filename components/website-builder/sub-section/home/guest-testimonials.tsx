"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import Pagination from "@/components/common/pagination"
import TestimonialAddModal from "@/components/website-builder/modals/home-modal/testimonial-add"
import TestimonialsTable from "@/components/website-builder/builders/home-builder/testimonial-table"
import { Testimonial } from "@/lib/website-builder/testimonial"
import { IMAGE_BASE_URL } from "@/services/api.endpoint"
import {
    createGuestTestimonial,
    deleteGuestTestimonial,
    getGuestTestimonialById,
    getGuestTestimonials,
    GuestTestimonialApiItem,
    updateGuestTestimonial,
} from "@/services/client/website-builder/guest-testimonials.api"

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
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [testimonialToDelete, setTestimonialToDelete] = useState<string | null>(null)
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

    const mapApiToTestimonial = useCallback((item: GuestTestimonialApiItem): Testimonial => ({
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
                await updateGuestTestimonial(id, {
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
                const data = await getGuestTestimonials()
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

    const confirmDelete = async () => {
        if (!testimonialToDelete) return

        try {
            await deleteGuestTestimonial(testimonialToDelete)

            updateTestimonials((prev) =>
                prev.filter((item) => item.id !== testimonialToDelete)
            )

            toast.success("Testimonial deleted successfully")
        } catch {
            toast.error("Failed to delete testimonial")
        } finally {
            setDeleteDialogOpen(false)
            setTestimonialToDelete(null)
        }
    }

    const handleViewDetails = async (id: string) => {
        try {
            const testimonial = await getGuestTestimonialById(id)
            setSelectedTestimonial(mapApiToTestimonial(testimonial))
            setModalMode("view")
            setModalOpen(true)
        } catch (error) {
            toast.error("Failed to load testimonial details")
        }
    }

    const handleEditDetails = async (id: string) => {
        try {
            const testimonial = await getGuestTestimonialById(id)
            setSelectedTestimonial(mapApiToTestimonial(testimonial))
            setModalMode("edit")
            setModalOpen(true)
        } catch (error) {
            toast.error("Failed to load testimonial for editing")
        }
    }

    const handleMoveToTrash = (id: string) => {
        setTestimonialToDelete(id)
        setDeleteDialogOpen(true)
    }

    const handleAddTestimonial = async (values: {
        guestName: string
        testimonial: string
        guestPhoto?: File | null
    }) => {
        setIsSaving(true)
        try {
            const created = await createGuestTestimonial({
                name: values.guestName,
                description: values.testimonial,
                image: values.guestPhoto,
                is_visible: true,
            })
            const createdItem: Testimonial = mapApiToTestimonial(created)
            updateTestimonials((prev) => [createdItem, ...prev])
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
            const updated = await updateGuestTestimonial(id, {
                name: values.guestName,
                description: values.testimonial,
                image: values.guestPhoto,
            })
            const updatedItem: Testimonial = mapApiToTestimonial(updated)
            updateTestimonials((prev) => prev.map((it) => (it.id === id ? updatedItem : it)))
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

            <AlertDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Delete Testimonial?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            This action cannot be undone. The testimonial will be
                            permanently removed.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel
                            onClick={() => setTestimonialToDelete(null)}
                        >
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={confirmDelete}
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}