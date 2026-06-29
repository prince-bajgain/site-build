"use client"
import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import GalleryAddModal from "@/components/website-builder/modals/gallery-modal/gallery-modal"
import GalleryPanel from "@/components/website-builder/builders/gallery-builder/gallery-panel"
import GalleryTopbar from "@/components/website-builder/builders/gallery-builder/gallery-topbar"
import { useGalleryCategories } from "@/hooks/client/website-builder/use-gallery-categories"
import { useGalleryImages } from "@/hooks/client/website-builder/use-gallery-images"

export default function GalleryValueSection() {
    const [modalOpen, setModalOpen] = useState(false)
    const [activeCategory, setActiveCategory] = useState("All")

    const { categories } = useGalleryCategories(true)
    const {
        images,
        isLoading,
        isSaving,
        addImage,
        removeImage,
    } = useGalleryImages(true, activeCategory)

    // FIX 1: Removed the redundant setModalOpen(false) — the modal closes
    // itself via onOpenChange. Errors are toasted by the hook already.
    const handleAddImages = async (files: File[], categoryId: number) => {
        await Promise.all(files.map((file) => addImage(file, categoryId)))
    }

    const handleDelete = async (id: string) => {
        await removeImage(Number(id))
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                {/* FIX 2: Added topbar row with "Add Image" button so the modal
                    can actually be opened. setModalOpen(true) was never called
                    before, making the modal permanently inaccessible. */}
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                    <GalleryTopbar
                        categories={categories.map((c) => ({
                            name: c.name,
                            slug: c.slug,
                        }))}
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />
                    <Button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        disabled={isSaving}
                        className="flex items-center gap-2"
                    >
                        <Plus className="h-4 w-4" />
                        Add Image
                    </Button>
                </div>

                <GalleryPanel
                    images={images.map((image) => ({
                        id: String(image.id),
                        image: image.image,
                    }))}
                    onDelete={handleDelete}
                    isSaving={isSaving}
                />
            </div>

            <GalleryAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode="add"
                onAdd={handleAddImages}
                categories={categories}
                isLoading={isSaving}
            />
        </>
    )
}