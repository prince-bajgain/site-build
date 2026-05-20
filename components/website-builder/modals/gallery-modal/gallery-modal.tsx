"use client"

import { useEffect, useState } from "react"
import { Upload, X } from "lucide-react"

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

type GalleryFormValues = {
    gallery_name: string
    categories: string[]
}

type ModalMode = "add" | "view" | "edit"

interface GalleryAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: GalleryFormValues & { id: string }
    onAdd?: (values: GalleryFormValues) => void
    onUpdate?: (id: string, values: GalleryFormValues) => void
}

export default function GalleryAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
}: GalleryAddModalProps) {
    const [name, setName] = useState("")
    const [categories, setCategories] = useState<string[]>([])


    useEffect(() => {
        if (!open) {
            setName("")
            setCategories([])
        } else if (mode === "view" || mode === "edit") {
            setName(value?.gallery_name || "")
            setCategories(value?.categories || [])
        }
    }, [open, mode, value])

    const handleSubmit = () => {
        const nextName = name.trim()
        const nextCategories = categories.map((c) => c.trim()).filter((c) => c)

        if (!nextName || nextCategories.length === 0) {
            return
        }

        if (mode === "add") {
            onAdd?.({
                gallery_name: nextName,
                categories: nextCategories,
            })
        } else if (mode === "edit" && value?.id) {
            onUpdate?.(value.id, {
                gallery_name: nextName,
                categories: nextCategories,
            })
        }
        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Image" : mode === "edit" ? "Edit Image" : "View Image"

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto p-0 gap-0 sm:max-w-4xl [&>button:last-child]:hidden">
                <DialogHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4">
                    <DialogTitle className="text-2xl font-semibold text-foreground">
                        {modalTitle}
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

                <div className="space-y-6 px-6 py-5">

                    <div>
                        <Label htmlFor="value-categories" className="mb-2 block text-base font-medium text-foreground">
                            Categories
                        </Label>
                        <Input
                            id="value-categories"
                            value={categories.join(", ")}
                            onChange={(e) => !isReadOnly && setCategories(e.target.value.split(",").map((v) => v.trim()))}
                            placeholder="e.g. Main Course, Dessert"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-foreground block mb-2">
                         Gallery Image
                        </label>
                        <div className="border border-dashed border-border min-h-44 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-foreground/50 transition-colors">
                        <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                        <p className="text-base text-foreground text-center">
                            Click or drag and drop to upload a file
                        </p>
                        <p className="text-xs text-muted-foreground text-center mt-1">
                            PNG, JPEG (Max 5 MB)
                        </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-10 min-w-28 text-base"
                        onClick={() => onOpenChange(false)}
                    >
                        {isReadOnly ? "Close" : "Cancel"}
                    </Button>
                    {!isReadOnly && (
                        <Button
                            type="button"
                            className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5"
                            onClick={handleSubmit}
                            disabled={!name.trim() || categories.length === 0}
                        >
                            {mode === "add" ? "Add Image" : "Update Image"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}