"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

interface FloorAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode: "add" | "view" | "edit"
    value?: { id: string; name: string; slug: string;}
    onAdd?: (values: { name: string; slug: string;}) => Promise<void>
    onUpdate?: (id: string, values: { name: string; slug: string;}) => Promise<void>
}

export default function FloorAddModal({
    open,
    onOpenChange,
    mode,
    value,
    onAdd,
    onUpdate,
}: FloorAddModalProps) {
    const [formData, setFormData] = useState({
        name: value?.name || "",
        slug: value?.slug || "",
    })
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (open) {
            setFormData({
                name: value?.name || "",
                slug: value?.slug || "",
            })
        }
    }, [open, value])

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value: inputValue } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: inputValue,
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const submitData = {
                name: formData.name,
                slug: formData.slug,
            }

            if (mode === "add" && onAdd) {
                await onAdd(submitData)
            } else if ((mode === "edit" || mode === "view") && onUpdate && value) {
                await onUpdate(value.id, submitData)
            }
            onOpenChange(false)
            setFormData({ name: "", slug: "" })
        } finally {
            setIsLoading(false)
        }
    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            setFormData({ name: "", slug: "" })
        }
        onOpenChange(newOpen)
    }

    const isViewMode = mode === "view"
    const title = mode === "add" ? "Add Floor" : mode === "edit" ? "Edit Floor" : "View Floor"

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="max-w-md">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="name" className="text-sm font-medium">
                            Floor Name
                        </Label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={(e) => !isViewMode && !isLoading && handleInputChange(e)}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter floor name"
                            className="mt-1"
                        />
                    </div>

                    <div>
                        <Label htmlFor="slug" className="text-sm font-medium">
                            Slug Value
                        </Label>
                        <Input
                            id="slug"
                            name="slug"
                            value={formData.slug}
                            onChange={handleInputChange}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter slug"
                            className="mt-1"
                        />
                    </div>

                    <div className="flex gap-2 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleOpenChange(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        {!isViewMode && (
                            <Button
                                type="submit"
                                disabled={isLoading || !formData.name.trim()}
                                className="flex-1"
                            >
                                {isLoading ? "Saving..." : mode === "add" ? "Add" : "Update"}
                            </Button>
                        )}
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
