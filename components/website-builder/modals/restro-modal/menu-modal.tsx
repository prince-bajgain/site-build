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
import { useRestaurantCategories } from "@/hooks/client/website-builder/use-restaurant-categories"

type MenuFormValues = {
    dish_name: string
    price: string
    types: string[]
    categories: string[]
}

type ModalMode = "add" | "view" | "edit"

interface MenuAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    value?: MenuFormValues & { id: string }
    onAdd?: (values: MenuFormValues) => void
    onUpdate?: (id: string, values: MenuFormValues) => void
}

export default function MenuAddModal({
    open,
    onOpenChange,
    mode = "add",
    value,
    onAdd,
    onUpdate,
}: MenuAddModalProps) {
    const [dish, setDish] = useState("")
    const [price, setPrice] = useState("")
    const [types, setTypes] = useState<string[]>([])
    const [selectedCategory, setSelectedCategory] = useState<string>("")
    const { categories, isLoading: isCategoriesLoading } = useRestaurantCategories(open)

    const typeOptions = [
        { value: "veg", label: "Veg" },
        { value: "non-veg", label: "Non-Veg" },
        { value: "spicy", label: "Spicy" },
    ]

    const typeSelectId = "select-type"
    const categorySelectId = "select-category"

    const selectedType = types[0] ?? ""

    const onSelectedTypeChange = (val: string) => setTypes(val ? [val] : [])
    const onSelectedCategoryChange = (val: string) => setSelectedCategory(val)

    useEffect(() => {
        if (!open) {
            setDish("")
            setPrice("")
            setTypes([])
            setSelectedCategory("")
        } else if (mode === "view" || mode === "edit") {
            setDish(value?.dish_name || "")
            setPrice(value?.price || "")
            setTypes(value?.types || [])
            setSelectedCategory(value?.categories?.[0] || "")
        }
    }, [open, mode, value])

    const handleSubmit = () => {
        const nextDish = dish.trim()
        const nextPrice = price.trim()
        const nextTypes = types.map((t) => t.trim()).filter((t) => t)
        const nextCategories = selectedCategory ? [selectedCategory] : []

        if (!nextDish || !nextPrice || nextTypes.length === 0 || nextCategories.length === 0) {
            return
        }

        if (mode === "add") {
            onAdd?.({
                dish_name: nextDish,
                price: nextPrice,
                types: nextTypes,
                categories: nextCategories,
            })
        } else if (mode === "edit" && value?.id) {
            onUpdate?.(value.id, {
                dish_name: nextDish,
                price: nextPrice,
                types: nextTypes,
                categories: nextCategories,
            })
        }
        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle = mode === "add" ? "Add New Dish" : mode === "edit" ? "Edit Dish" : "View Dish"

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
                        <Label htmlFor="value-dish" className="mb-2 block text-base font-medium text-foreground">
                            Dish Name
                        </Label>
                        <Input
                            id="value-dish"
                            value={dish}
                            onChange={(e) => !isReadOnly && setDish(e.target.value)}
                            placeholder="e.g. Momo,Pizza,Burger"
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
                            type="string"
                            value={price}
                            onChange={(e) => !isReadOnly && setPrice(e.target.value) || 0}
                            placeholder="e.g. 10.99"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="value-types" className="mb-2 block text-base font-medium text-foreground">
                            Type
                        </Label>
                        <Select value={selectedType} onValueChange={onSelectedTypeChange}>
                            <SelectTrigger
                                id={typeSelectId}
                                className="h-10 w-full rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
                            >
                                <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                                {typeOptions.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                        {type.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="value-categories" className="mb-2 block text-base font-medium text-foreground">
                            Category
                        </Label>
                        <Select value={selectedCategory} onValueChange={onSelectedCategoryChange} disabled={isReadOnly || isCategoriesLoading}>
                            <SelectTrigger
                                id={categorySelectId}
                                className="h-10 w-full rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
                            >
                                <SelectValue placeholder={isCategoriesLoading ? "Loading categories..." : "Select a category"} />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem key={category.slug} value={category.slug}>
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
                            disabled={!dish.trim() || !price.toString().trim() || types.length === 0 || !selectedCategory}
                        >
                            {mode === "add" ? "Add Dish" : "Update Dish"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}