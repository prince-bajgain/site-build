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
import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"

type FacilityFormValues = {
    facility_name: string
    description: string
}

type ModalMode = "add" | "view" | "edit"

interface FacilityAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: FacilityFormValues & { id: string }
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

    useEffect(() => {
        if (!open) {
            setName("")
            setDescription("")
        } else if (mode === "view" || mode === "edit") {
            setName(value?.facility_name || "")
            setDescription(value?.description || "")
        }
    }, [open, mode, value])

    const handleSubmit = () => {
        const nextFacilityName = name.trim()
        const nextDescription = description.trim()
        
        if (!nextFacilityName || !nextDescription ) {
            return
        }

        if (mode === "add") {
            onAdd?.({
                facility_name: nextFacilityName,
                description: nextDescription,
            })
        } else if (mode === "edit" && value?.id) {
            onUpdate?.(value.id, {
                facility_name: nextFacilityName,
                description: nextDescription,
            })
        }
        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Facility" : mode === "edit" ? "Edit Facility" : "View Facility"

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
                            disabled={!name.trim() || !description.toString().trim()}
                        >
                            {mode === "add" ? "Add New Facility" : "Update Facility"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}