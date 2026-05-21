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
    onAdd?: (file: File, categoryId: number) => void
    onUpdate?: (id: string, values: GalleryFormValues) => void
    categories?: { id: number; name: string; slug: string }[]
    isLoading?: boolean;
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
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [previewName, setPreviewName] = useState<string>("")


    useEffect(() => {
        if (!open) {
            setName("")
            setSelectedFile(null)
            setSelectedCategory(null)
            setPreviewUrl(null)
            setPreviewName("")
        } else if (mode === "view" || mode === "edit") {
            setName(value?.gallery_name || "")
        }
    }, [open, mode, value])

    useEffect(() => {
        if (selectedFile) {
            const url = URL.createObjectURL(selectedFile)
            setPreviewUrl(url)
            setPreviewName(selectedFile.name)
            return () => URL.revokeObjectURL(url)
        }
        setPreviewUrl(null)
        setPreviewName("")
    }, [selectedFile])

    const handleSubmit = () => {
        const nextName = name.trim()
        // require file and selected category for add
        if (mode === "add") {
            if (!selectedFile || !selectedCategory) return
        }

        if (mode === "add") {
            if (!selectedFile || !selectedCategory) return
            onAdd?.(selectedFile, selectedCategory)
        } else if (mode === "edit" && value?.id) {
            onUpdate?.(value.id, {
                gallery_name: nextName,
                categories: [],
            })
        }
        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Image" : mode === "edit" ? "Edit Image" : "View Image"


        const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
                const file = event.target.files?.[0] ?? null
                setSelectedFile(file)
                if (fileInputRef.current) fileInputRef.current.value = ""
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
                    <div className="space-y-2">
                        <Label className="block text-base font-medium text-foreground">
                            Category
                        </Label>
                        <Select
                            value={selectedCategory ? selectedCategory.toString() : ""}
                            onValueChange={(value) => setSelectedCategory(Number(value))}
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

                    <div className="space-y-2">
                        <Label className="block text-base font-medium text-foreground">
                            Banner Image
                        </Label>
                        <div className="relative overflow-hidden rounded-md border border-border bg-muted">
                            {previewUrl ? (
                                <button
                                    type="button"
                                    className="relative block w-full cursor-pointer"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <img
                                        src={previewUrl}
                                        alt="Selected image preview"
                                        className="h-56 w-full object-cover"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent p-4 text-left text-white">
                                        <div className="text-sm font-medium">Selected image</div>
                                        <div className="truncate text-xs text-white/85">{previewName}</div>
                                    </div>
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="flex min-h-56 w-full flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
                                    <p className="text-base text-foreground">Click or drag and drop to upload a file</p>
                                    <p className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
                                </button>
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/png,image/jpeg,image/jpg"
                                className="hidden"
                                onChange={handleFileChange}
                                disabled={isLoading}
                            />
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
                            disabled={mode === 'add' ? (!selectedFile || !selectedCategory) : !name.trim()}
                        >
                            {mode === "add" ? "Add Image" : "Update Image"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}