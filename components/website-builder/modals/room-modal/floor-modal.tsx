"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

interface FloorAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode: "add" | "view" | "edit"
    value?: { id: string; name: string; description: string; level?: number }
    onAdd?: (values: { name: string; description: string; level?: number }) => Promise<void>
    onUpdate?: (id: string, values: { name: string; description: string; level?: number }) => Promise<void>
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
        description: value?.description || "",
        level: value?.level?.toString() || "",
    })
    const [isLoading, setIsLoading] = useState(false)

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
                description: formData.description,
                level: formData.level ? Number(formData.level) : undefined,
            }

            if (mode === "add" && onAdd) {
                await onAdd(submitData)
            } else if ((mode === "edit" || mode === "view") && onUpdate && value) {
                await onUpdate(value.id, submitData)
            }
            onOpenChange(false)
            setFormData({ name: "", description: "", level: "" })
        } finally {
            setIsLoading(false)
        }
    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            setFormData({ name: "", description: "", level: "" })
        }
        onOpenChange(newOpen)
    }

    const isViewMode = mode === "view"
    const title = mode === "add" ? "Add Floor" : mode === "edit" ? "Edit Floor" : "View Floor"

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-md">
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
                            onChange={handleInputChange}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter floor name"
                            className="mt-1"
                        />
                    </div>

                    <div>
                        <Label htmlFor="description" className="text-sm font-medium">
                            Description
                        </Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter description"
                            className="mt-1"
                            rows={3}
                        />
                    </div>

                    <div>
                        <Label htmlFor="level" className="text-sm font-medium">
                            Level (Optional)
                        </Label>
                        <Input
                            id="level"
                            name="level"
                            type="number"
                            value={formData.level}
                            onChange={handleInputChange}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter floor level"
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
