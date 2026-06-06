"use client"

import { useState, useEffect } from "react"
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useRoomFacilityCategories } from "@/hooks/client/website-builder/use-room-facility-categories"

interface FacilityItemAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode: "add" | "view" | "edit"
    value?: { id: number; created_at: string; updated_at: string; name: string; category: number; categoryName?: string }
    onAdd?: (values: { name: string; category: number }) => Promise<void>
    onUpdate?: (id: string, values: { name: string; category: number }) => Promise<void>
}

export default function FacilityItemAddModal({
    open,
    onOpenChange,
    mode,
    value,
    onAdd,
    onUpdate,
}: FacilityItemAddModalProps) {
    const { categories, isLoading: isLoadingCategories } = useRoomFacilityCategories()
    const [formData, setFormData] = useState({
        name: value?.name || "",
        category: value?.category?.toString() || "",
    })
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (open) {
            setFormData({
                name: value?.name || "",
                category: value?.category?.toString() || "",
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
            if (mode === "add" && onAdd) {
                await onAdd({
                    name: formData.name,
                    category: Number(formData.category),
                })
            } else if ((mode === "edit" || mode === "view") && onUpdate && value) {
                await onUpdate(String(value.id), {
                    name: formData.name,
                    category: Number(formData.category),
                })
            }
            onOpenChange(false)
            setFormData({ name: "", category: "" })
        } finally {
            setIsLoading(false)
        }
    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!newOpen) {
            setFormData({ name: "", category: "" })
        }
        onOpenChange(newOpen)
    }

    const isViewMode = mode === "view"
    const title = mode === "add" ? "Add Facility Item" : mode === "edit" ? "Edit Facility Item" : "View Facility Item"

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="max-w-md">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="name" className="text-sm font-medium">
                            Facility Item Name
                        </Label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            disabled={isViewMode || isLoading}
                            placeholder="Enter facility item name"
                            className="mt-1"
                        />
                    </div>

                    <div>
                        <Label htmlFor="category" className="text-sm font-medium">
                            Category
                        </Label>
                        <Select
                            value={formData.category}
                            onValueChange={(val) => setFormData((prev) => ({ ...prev, category: val }))}
                            disabled={isViewMode || isLoading || isLoadingCategories}
                        >
                            <SelectTrigger id="category" className="mt-1 w-full">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id.toString()}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {value?.categoryName && (
                            <p className="mt-1 text-xs text-muted-foreground">
                                Category: {value.categoryName}
                            </p>
                        )}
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
                                disabled={isLoading || !formData.name.trim() || !formData.category.trim()}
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
