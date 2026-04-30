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
                            value={name}
                            onChange={(e) => !isReadOnly && setName(e.target.value)}
                            placeholder="e.g. Momo,Pizza,Burger"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="value-price" className="mb-2 block text-base font-medium text-foreground">
                            Description
                        </Label>
                        <Input
                            id="value-description"
                            type="string"
                            value={description}
                            onChange={(e) => !isReadOnly && setDescription(e.target.value) || 0}
                            placeholder="e.g. 10.99"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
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