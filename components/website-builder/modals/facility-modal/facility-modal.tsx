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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"

type FacilityFormValues = {
    name: string
    description: string
    image?: File | null
}

type ModalMode = "add" | "view" | "edit"

interface FacilityAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: Omit<FacilityFormValues, "image"> & { id: string; imageUrl?: string } | null
    onAdd?: (values: FacilityFormValues) => void
    onUpdate?: (id: string, values: FacilityFormValues) => void
}

export default function FacilityAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
}: FacilityAddModalProps) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!open) {
            setName("")
            setDescription("")
            setImageFile(null)
            setImagePreviewUrl(null)
        } else if (mode === "view" || mode === "edit") {
            setName(value?.name || "")
            setDescription(value?.description || "")
            setImageFile(null)
            setImagePreviewUrl(value?.imageUrl || null)
        }
    }, [open, mode, value])

    useEffect(() => {
        if (!imageFile) {
            return;
        }

        const objectUrl = URL.createObjectURL(imageFile)
        setImagePreviewUrl(objectUrl)

        return () => URL.revokeObjectURL(objectUrl)
    }, [imageFile])

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setImageFile(file)
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    const handleSubmit = () => {
        const nextFacilityName = name.trim()
        const nextDescription = description.trim()
        
        if (!nextFacilityName || !nextDescription ) {
            return
        }

        if (mode === "add") {
            onAdd?.({
                name: nextFacilityName,
                description: nextDescription,
                image: imageFile,
            })
        } else if (mode === "edit" && value?.id) {
            onUpdate?.(value.id, {
                name: nextFacilityName,
                description: nextDescription,
                image: imageFile,
            })
        }
        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Facility" : mode === "edit" ? "Edit Facility" : "View Facility"

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="max-h-[90vh] overflow-y-auto p-0 gap-0 sm:max-w-4xl [&>button:last-child]:hidden">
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
                        <Label htmlFor="value-facility" className="mb-2 block text-base font-medium text-foreground">
                            Facility Name
                        </Label>
                        <Input
                            id="value-facility"
                            value={name}
                            onChange={(e) => !isReadOnly && setName(e.target.value)}
                            placeholder="e.g. Spa & Wellness"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>
                    <div>
                        <Label htmlFor="facility-description" className="mb-2 block text-base font-medium text-foreground">
                            Description
                        </Label>

                        {isReadOnly ? (
                            <div
                                className="flex field-sizing-content min-h-40 w-full rounded-md border border-input bg-muted/30 px-2.5 py-2 text-base text-foreground prose prose-sm max-w-none [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:ml-4"
                                dangerouslySetInnerHTML={{ __html: description }}
                            />
                        ) : (
                            <SunEditorRichTextEditor
                                value={description}
                                onChange={setDescription}
                                placeholder="e.g. Our award-winning spa offers a sanctuary of calm with a 20m heated pool, vitality pool, sauna..."
                                minHeight={200}
                                className="mb-0!"
                            />
                        )}
                    </div>
                    <div>
                        <label className="text-sm font-medium text-foreground block mb-2">
                            Facility Image
                        </label>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/jpg"
                            className="hidden"
                            onChange={handleFileChange}
                            disabled={isReadOnly}
                        />

                        {imagePreviewUrl ? (
                            <div className="relative overflow-hidden rounded-md border border-border">
                                <img
                                    src={imagePreviewUrl}
                                    alt="Facility preview"
                                    className="h-32 w-full object-cover"
                                />
                                {!isReadOnly && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setImageFile(null)
                                            setImagePreviewUrl(null)
                                        }}
                                        className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
                                        aria-label="Remove image"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isReadOnly}
                                className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center border border-dashed border-border p-8 transition-colors hover:border-foreground/50 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                                <p className="text-center text-base text-foreground">
                                    Click or drag and drop to upload a file
                                </p>
                                <p className="mt-1 text-center text-xs text-muted-foreground">
                                    PNG, JPEG (Max 5 MB)
                                </p>
                            </button>
                        )}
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
                            disabled={!name.trim() || !description.toString().trim() || (mode === "add" && !imageFile)}
                        >
                            {mode === "add" ? "Add New Facility" : "Update Facility"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}