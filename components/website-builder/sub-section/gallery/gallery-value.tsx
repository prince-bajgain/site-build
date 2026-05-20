"use client"

import { useState } from "react"

import Pagination from "@/components/common/pagination"
import GalleryAddModal from "@/components/website-builder/modals/gallery-modal/gallery-modal"
import GalleryPanel from "@/components/website-builder/builders/gallery-builder/gallery-panel"
import GalleryTopbar from "@/components/website-builder/builders/gallery-builder/gallery-topbar"
import GalleryCategoryModal from "@/components/website-builder/modals/gallery-modal/category-modal"
import { useGalleryCategories } from "@/hooks/client/website-builder/use-gallery-categories"

type GalleryItem = {
    id: string
    gallery_name: string
    categories: string[]
}

const INITIAL_VALUES: GalleryItem[] = [
    {
        id: "1",
        gallery_name: "Gallery 1",
        categories: ["Main"],
    },
]

export default function GalleryValueSection() {
    const [values, setValues] = useState(INITIAL_VALUES)
    const [modalOpen, setModalOpen] = useState(false)
    const [categoryModalOpen, setCategoryModalOpen] = useState(false)
    const [activeCategory, setActiveCategory] = useState("All")
    const { categories } = useGalleryCategories(true)


    const handleAddValue = (newValues: { gallery_name: string; categories: string[] }) => {
        const newValue: GalleryItem = {
            id: String(values.length + 1),
            gallery_name: newValues.gallery_name,
            categories: newValues.categories,
        }
        setValues((prev) => [...prev, newValue])
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <GalleryTopbar
                    categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    onAddCategory={() => setCategoryModalOpen(true)}
                    onAddImage={() => setModalOpen(true)}
                />

                <GalleryPanel />

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={1}
                        totalPages={1}
                        onPageChange={() => undefined}
                    />
                </div>
            </div>

            <GalleryAddModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode="add"
                onAdd={handleAddValue}
            />

            <GalleryCategoryModal
                open={categoryModalOpen}
                onOpenChange={setCategoryModalOpen}
            />
        </>
    )
}