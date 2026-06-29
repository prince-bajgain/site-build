"use client"

import { ChangeEvent, useEffect, useRef, useState } from "react"
import { Upload, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
    // FIX 1: onAdd receives File[] (multiple files) and a single categoryId
    onAdd?: (files: File[], categoryId: number) => void
    onUpdate?: (id: string, values: GalleryFormValues) => void
    categories?: { id: number; name: string; slug: string }[]
    isLoading?: boolean
}

export default function GalleryAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
    isLoading = false,
    categories: availableCategories,
}: GalleryAddModalProps) {
    const [name, setName] = useState("")
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
    const [selectedFiles, setSelectedFiles] = useState<File[]>([])
    const [previewUrls, setPreviewUrls] = useState<string[]>([])

    useEffect(() => {
        if (!open) {
            setName("")
            setSelectedCategory(null)
            setSelectedFiles([])
            setPreviewUrls([])
        } else if (mode === "view" || mode === "edit") {
            setName(value?.gallery_name || "")
        }
    }, [open, mode, value])

    useEffect(() => {
        const urls = selectedFiles.map((file) => URL.createObjectURL(file))
        setPreviewUrls(urls)
        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url))
        }
    }, [selectedFiles])

    const handleSubmit = () => {
        // FIX 2: Removed duplicated guard block — single check per mode
        if (mode === "add") {
            if (!selectedFiles.length || !selectedCategory) return
            onAdd?.(selectedFiles, selectedCategory)
            onOpenChange(false)
        } else if (mode === "edit" && value?.id) {
            const nextName = name.trim()
            if (!nextName) return
            onUpdate?.(value.id, {
                gallery_name: nextName,
                // FIX 3: Pass current categories from value instead of empty array
                categories: value.categories ?? [],
            })
            onOpenChange(false)
        }
    }

    const isReadOnly = mode === "view"
    const modalTitle =
        mode === "add" ? "Add New Image" : mode === "edit" ? "Edit Image" : "View Image"

    const removeImage = (index: number) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    }

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files ?? [])
        if (!files.length) return
        setSelectedFiles((prev) => [...prev, ...files])
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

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
                    {/* FIX 4: Show category select only in add mode; show name field in edit mode */}
                    {mode === "add" && (
                        <div className="space-y-2">
                            <Label className="block text-base font-medium text-foreground">
                                Category
                            </Label>
                            <Select
                                value={selectedCategory ? selectedCategory.toString() : ""}
                                onValueChange={(val) => setSelectedCategory(Number(val))}
                                disabled={isLoading}
                            >
                                <SelectTrigger className="h-10 w-full rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {availableCategories?.map((category) => (
                                        <SelectItem key={category.id} value={category.id.toString()}>
                                            {category.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {(mode === "edit" || mode === "view") && (
                        <div className="space-y-2">
                            <Label className="block text-base font-medium text-foreground">
                                Image Name
                            </Label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isReadOnly || isLoading}
                                placeholder="Enter image name"
                                className="h-10 w-full rounded-none border border-border/60 px-3 text-sm outline-none focus:ring-0 disabled:opacity-60"
                            />
                        </div>
                    )}

                    {/* FIX 5: Only show file upload in add mode; view/edit shows existing image */}
                    {mode === "add" && (
                        <div className="space-y-2">
                            <Label className="block text-base font-medium text-foreground">
                                Banner Image
                            </Label>
                            <div className="relative overflow-hidden rounded-md border border-border bg-muted">
                                {previewUrls.length ? (
                                    <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3">
                                        {previewUrls.map((url, index) => (
                                            <div
                                                key={index}
                                                className="relative overflow-hidden rounded-md border"
                                            >
                                                <img
                                                    src={url}
                                                    className="h-40 w-full object-cover"
                                                    alt={`Preview ${index + 1}`}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white"
                                                >
                                                    <X className="h-4 w-4" />
                                                </button>
                                                <div className="truncate p-2 text-xs">
                                                    {selectedFiles[index]?.name}
                                                </div>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={isLoading}
                                            className="flex h-40 items-center justify-center rounded-md border border-dashed disabled:opacity-60"
                                        >
                                            <Upload className="h-8 w-8" />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        className="flex min-h-56 w-full flex-col items-center justify-center disabled:opacity-60"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={isLoading}
                                    >
                                        <Upload className="mb-2 h-10 w-10" />
                                        <p>Click or drag and drop to upload files</p>
                                        <p className="text-xs text-muted-foreground">
                                            PNG, JPEG (Max 5 MB each)
                                        </p>
                                    </button>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    accept="image/png,image/jpeg,image/jpg"
                                    className="hidden"
                                    onChange={handleFileChange}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>
                    )}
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
                            disabled={
                                isLoading ||
                                // FIX 6: Clean, non-duplicated disabled logic per mode
                                (mode === "add"
                                    ? !selectedFiles.length || !selectedCategory
                                    : !name.trim())
                            }
                        >
                            {isLoading
                                ? mode === "add" ? "Uploading…" : "Saving…"
                                : mode === "add" ? "Add Image" : "Update Image"
                            }
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}