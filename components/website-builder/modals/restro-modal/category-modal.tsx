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

interface CategoryModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onAdd?: (name: string) => void
}

export default function CategoryModal({ open, onOpenChange, onAdd }: CategoryModalProps) {
    const [name, setName] = useState("")

    useEffect(() => {
        if (!open) setName("")
    }, [open])

    const handleSubmit = () => {
        const n = name.trim()
        if (!n) return
        onAdd?.(n)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md overflow-y-auto p-0 gap-0 sm:max-w-xl [&>button:last-child]:hidden">
                <DialogHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4">
                    <DialogTitle className="text-2xl font-semibold text-foreground">
                        Add new category
                     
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

                <div className="space-y-4 px-6 py-5">
                    <div>
                        <Label htmlFor="category-name" className="mb-2 block text-base font-medium text-foreground">Name</Label>
                        <Input id="category-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Breakfast" className="h-11 text-base" />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
                    <Button type="button" variant="outline" className="h-10 min-w-28 text-base" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button type="button" className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5" onClick={handleSubmit} disabled={!name.trim()}>Add Category</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
