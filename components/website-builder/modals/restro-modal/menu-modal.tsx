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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRestaurantMenuItems } from "@/hooks/client/website-builder/use-restaurant-menu-items"

type MenuFormValues = {
    name: string
    price: number
    type: string
    category: number
}

type ModalMode = "add" | "view" | "edit"

interface MenuAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: {
        id: number
        name: string
        price: number
        type: string
        category: number
        is_visible: boolean
    }
    onAdd?: (values: MenuFormValues) => void
    onUpdate?: (id: number, values: MenuFormValues) => void
}

export default function MenuAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
}: MenuAddModalProps) {
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [type, setType] = useState("")
    const [categoryId, setCategoryId] = useState("")
    const { categories, isLoading: isCategoriesLoading } = useRestaurantMenuItems(open)

    const typeOptions = [
        { value: "veg", label: "Veg" },
        { value: "non-veg", label: "Non-Veg" },
    ]

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Dish" : mode === "edit" ? "Edit Dish" : "View Dish"

    useEffect(() => {
        if (!open) {
            setName("")
            setPrice("")
            setType("")
            setCategoryId("")
        } else if (mode === "view" || mode === "edit") {
            setName(value?.name || "")
            setPrice(value?.price?.toString() || "")
            setType(value?.type || "")
            setCategoryId(value?.category?.toString() || "")
        }
    }, [open, mode, value])

    const handleSubmit = async () => {
        const nextName = name.trim()
        const nextPrice = parseFloat(price)
        const nextType = type.trim()
        const nextCategoryId = parseInt(categoryId)

        if (!nextName || !nextPrice || !nextType || !nextCategoryId) {
            return
        }

        try {
            if (mode === "add") {
                await onAdd?.({
                    name: nextName,
                    price: nextPrice,
                    type: nextType,
                    category: nextCategoryId,
                })
            } else if (mode === "edit" && value?.id) {
                await onUpdate?.(value.id, {
                    name: nextName,
                    price: nextPrice,
                    type: nextType,
                    category: nextCategoryId,
                })
            }
            onOpenChange(false)
        } catch (error) {
            console.error("Failed to save dish:", error)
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
                    <div>
                        <Label htmlFor="value-name" className="mb-2 block text-base font-medium text-foreground">
                            Dish Name
                        </Label>
                        <Input
                            id="value-name"
                            value={name}
                            onChange={(e) => !isReadOnly && setName(e.target.value)}
                            placeholder="e.g. Momo, Pizza, Burger"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="value-price" className="mb-2 block text-base font-medium text-foreground">
                            Price
                        </Label>
                        <Input
                            id="value-price"
                            type="number"
                            value={price}
                            onChange={(e) => !isReadOnly && setPrice(e.target.value)}
                            placeholder="e.g. 10.99"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="value-type" className="mb-2 block text-base font-medium text-foreground">
                            Type
                        </Label>
                        <Select value={type} onValueChange={setType} disabled={isReadOnly || isCategoriesLoading}>
                            <SelectTrigger
                                id="value-type"
                                className="h-10 w-full rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
                            >
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                {typeOptions.map((opt) => (
                                    <SelectItem key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="value-category" className="mb-2 block text-base font-medium text-foreground">
                            Category
                        </Label>
                        <Select value={categoryId} onValueChange={setCategoryId} disabled={isReadOnly || isCategoriesLoading}>
                            <SelectTrigger
                                id="value-category"
                                className="h-10 w-full rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
                            >
                                <SelectValue placeholder={isCategoriesLoading ? "Loading categories..." : "Select a category"} />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem key={category.id} value={category.id.toString()}>
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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
                            disabled={!name.trim() || !price || !type || !categoryId}
                        >
                            {mode === "add" ? "Add Dish" : "Update Dish"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}