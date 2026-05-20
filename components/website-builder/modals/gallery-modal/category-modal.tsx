"use client"

import { useEffect, useState } from "react"
import { PencilLine, Trash2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"
import { useGalleryCategories } from "@/hooks/client/website-builder/use-gallery-categories"

interface GalleryCategoryModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export default function GalleryCategoryModal({ open, onOpenChange }: GalleryCategoryModalProps) {
    const [name, setName] = useState("")
    const [editingSlug, setEditingSlug] = useState<string | null>(null)
    const [deleteSlug, setDeleteSlug] = useState<string | null>(null)
    const [deleteName, setDeleteName] = useState("")
    const { categories, addCategory, updateCategory, removeCategory, isSaving } = useGalleryCategories(open)

    useEffect(() => {
        if (!open) {
            setName("")
            setEditingSlug(null)
            setDeleteSlug(null)
            setDeleteName("")
        }
    }, [open])

    const handleSubmit = async () => {
        const nextName = name.trim()
        if (!nextName) return

        try {
            if (editingSlug) {
                await updateCategory(editingSlug, nextName)
            } else {
                await addCategory(nextName)
            }
            setName("")
            setEditingSlug(null)
            onOpenChange(false)
        } catch (error) {
            console.error("Failed to save gallery category:", error)
        }
    }

    const handleEdit = (slug: string, currentName: string) => {
        setEditingSlug(slug)
        setName(currentName)
    }

    const handleDelete = (slug: string) => {
        const category = categories.find((item) => item.slug === slug)
        setDeleteSlug(slug)
        setDeleteName(category?.name || "this category")
    }

    const confirmDelete = async () => {
        if (!deleteSlug) return

        try {
            await removeCategory(deleteSlug)
            if (editingSlug === deleteSlug) {
                setEditingSlug(null)
                setName("")
            }
            setDeleteSlug(null)
            setDeleteName("")
        } catch (error) {
            console.error("Failed to delete gallery category:", error)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto gap-0 p-0 sm:max-w-xl [&>button:last-child]:hidden">
                <DialogHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4">
                    <DialogTitle className="text-2xl font-semibold text-foreground">
                        {editingSlug ? "Edit gallery category" : "Add new gallery category"}
                    </DialogTitle>
                    <DialogDescription className="hidden" />
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        className="text-foreground/80 transition-colors hover:text-foreground"
                        aria-label="Close modal"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </DialogHeader>

                <div className="space-y-5 px-6 py-5">
                    <div>
                        <Label htmlFor="gallery-category-name" className="mb-2 block text-base font-medium text-foreground">
                            Name
                        </Label>
                        <Input
                            id="gallery-category-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Poolside"
                            className="h-11 text-base"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="text-sm font-medium text-foreground">Existing categories</div>
                        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                            {categories.length === 0 ? (
                                <div className="rounded-md border border-dashed border-border px-4 py-3 text-sm text-neutral-6">
                                    No categories yet
                                </div>
                            ) : (
                                categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2"
                                    >
                                        <div className="min-w-0">
                                            <div className="truncate text-sm font-medium text-foreground">{category.name}</div>
                                            <div className="truncate text-xs text-neutral-6">{category.slug}</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="h-8 px-3 text-xs"
                                                onClick={() => handleEdit(category.slug, category.name)}
                                                disabled={isSaving}
                                            >
                                                <PencilLine className="mr-1.5 h-3.5 w-3.5" />
                                                Edit
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="h-8 px-3 text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
                                                onClick={() => handleDelete(category.slug)}
                                                disabled={isSaving}
                                            >
                                                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-10 min-w-28 text-base"
                        onClick={() => {
                            setEditingSlug(null)
                            setName("")
                            onOpenChange(false)
                        }}
                        disabled={isSaving}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5"
                        onClick={handleSubmit}
                        disabled={!name.trim() || isSaving}
                    >
                        {isSaving ? (editingSlug ? "Updating..." : "Adding...") : editingSlug ? "Update Category" : "Add Category"}
                    </Button>
                </div>
            </DialogContent>

            <ConfirmDeleteDialog
                open={!!deleteSlug}
                itemName={deleteName || "this category"}
                onClose={() => {
                    setDeleteSlug(null)
                    setDeleteName("")
                }}
                onConfirm={confirmDelete}
            />
        </Dialog>
    )
}