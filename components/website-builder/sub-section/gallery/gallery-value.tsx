"use client"

import { useState } from "react"

import GalleryAddModal from "@/components/website-builder/modals/gallery-modal/gallery-modal"
import GalleryPanel from "@/components/website-builder/builders/gallery-builder/gallery-panel"
import GalleryTopbar from "@/components/website-builder/builders/gallery-builder/gallery-topbar"
import { useGalleryCategories } from "@/hooks/client/website-builder/use-gallery-categories"
import { useGalleryImages } from "@/hooks/client/website-builder/use-gallery-images"


export default function GalleryValueSection() {
    const [modalOpen, setModalOpen] = useState(false)
    const [activeCategory, setActiveCategory] = useState("All")
    const { categories } = useGalleryCategories(true)
    const { images, isLoading, isSaving, addImage, removeImage } = useGalleryImages(true, activeCategory)


    const handleAddValue = async (file: File, categoryId: number) => {
        try {
            await addImage(file, categoryId)
            setModalOpen(false)
        } catch (error) {
            console.error(error)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await removeImage(Number(id))
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <GalleryTopbar
                    categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />

                <GalleryPanel
                    images={images.map((i) => ({ id: String(i.id), image: i.image }))}
                    onDelete={handleDelete}
                    isSaving={isSaving}
                />
            </div>

            <GalleryAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode="add"
                onAdd={handleAddValue}
                categories={categories}
                
            />

        </>
    )
}