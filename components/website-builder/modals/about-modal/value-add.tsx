"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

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

type ValueFormValues = {
    title: string
    description: string
}

type ModalMode = "add" | "view" | "edit"

interface ValueAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: ValueFormValues & { id: string }
    onAdd?: (values: ValueFormValues) => Promise<void> | void
    onUpdate?: (id: string, values: ValueFormValues) => Promise<void> | void
    isSaving?: boolean
}

export default function ValueAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
    isSaving = false,
}: ValueAddModalProps) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    useEffect(() => {
        if (!open) {
            setTitle("")
            setDescription("")
        } else if (mode === "view" || mode === "edit") {
            setTitle(value?.title || "")
            setDescription(value?.description || "")
        }
    }, [open, mode, value])

    const handleSubmit = async () => {
        const nextTitle = title.trim()
        const nextDescription = description.trim()

        if (!nextTitle || !nextDescription) {
            return
        }

        try {
            if (mode === "add") {
                await onAdd?.({
                    title: nextTitle,
                    description: nextDescription,
                })
            } else if (mode === "edit" && value?.id) {
                await onUpdate?.(value.id, {
                    title: nextTitle,
                    description: nextDescription,
                })
            }
            onOpenChange(false)
        } catch (error) {
            console.error("Failed to save value:", error)
        }
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Value" : mode === "edit" ? "Edit Value" : "View Value"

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
                        <Label htmlFor="value-title" className="mb-2 block text-base font-medium text-foreground">
                            Title
                        </Label>
                        <Input
                            id="value-title"
                            value={title}
                            onChange={(e) => !isReadOnly && setTitle(e.target.value)}
                            placeholder="e.g. Best Luxury Hotel"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="value-description" className="mb-2 block text-base font-medium text-foreground">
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
                                placeholder="e.g. valued by Travel & Leisure for outstanding luxury accommodations..."
                                minHeight={200}
                                className="mb-0!"
                            />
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
                            disabled={isSaving || !title.trim() || !description.trim()}
                        >
                            {mode === "add" ? "Add Value" : "Update Value"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}