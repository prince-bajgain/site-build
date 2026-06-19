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

type RoomFormValues = {
    roomName: string
    facilities: string[]
    roomPhoto?: File | null
}

type RoomModalValue = {
    id: string
    roomName: string
    roomPhoto: string[]|undefined
    facilities: string[]
    price: string
    roomLink: string
    visibleOnSite: boolean
}

type ModalMode = "add" | "view" | "edit"

interface RoomAddModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    room?: RoomModalValue
    facilityCategories?: string[]
    onAdd?: (values: RoomFormValues) => Promise<void> | void
    onUpdate?: (id: string, values: RoomFormValues) => Promise<void> | void
    isSaving?: boolean
}

export default function RoomAddModal({
    open,
    onOpenChange,
    mode = "add",
    room,
    facilityCategories = [],
    onAdd,
    onUpdate,
    isSaving = false,
}: RoomAddModalProps) {
    const [roomName, setRoomName] = useState("")
    const [facilities, setFacilities] = useState<string[]>([])
    const [roomPhoto, setRoomPhoto] = useState<File | null>(null)
    const [roomPhotoPreview, setRoomPhotoPreview] = useState<string | undefined>(undefined)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!open) {
            setRoomName("")
            setFacilities([])
            setRoomPhoto(null)
            setRoomPhotoPreview(undefined)
            return
        }

        if (mode === "view" || mode === "edit") {
            setRoomName(room?.roomName || "")
            setFacilities(room?.facilities || [])
            setRoomPhoto(null)
            setRoomPhotoPreview(room?.roomPhoto?.[0])
        }
    }, [open, mode, room])

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setRoomPhoto(file)

        const reader = new FileReader()
        reader.onload = (event) => {
            const result = event.target?.result
            if (typeof result === "string") {
                setRoomPhotoPreview(result)
            }
        }
        reader.readAsDataURL(file)

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    const handleSubmit = async () => {
        const nextRoomName = roomName.trim()


        if (!nextRoomName || !facilities.length) {
            return
        }

        const values: RoomFormValues = {
            roomName: nextRoomName,
            facilities,
            roomPhoto,
        }

        if (mode === "add") {
            await onAdd?.(values)
        } else if (mode === "edit" && room?.id) {
            await onUpdate?.(room.id, values)
        }

        onOpenChange(false)
    }

    const isReadOnly = mode === "view"
    const modalTitle =
        mode === "add"
            ? "Add New Room"
            : mode === "edit"
                ? "Edit Room Details"
                : "View Room Details"

    const cancelLabel = mode === "edit" ? "Discard Changes" : "Cancel"
    const submitLabel = mode === "add" ? "Add Testimonial" : "Save Changes"

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[85vh] overflow-y-auto gap-0 p-0 sm:max-w-4xl [&>button:last-child]:hidden">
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

                <div className="space-y-5 px-6 py-5">
                    {facilityCategories.length > 0 && (
                        <div>
                            <Label className="mb-2 block text-base font-medium text-foreground">
                                Facility Categories
                            </Label>
                            <div className="flex flex-wrap gap-2 rounded-md border border-border bg-muted/20 p-3">
                                {facilityCategories.map((category) => (
                                    <span
                                        key={category}
                                        className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <Label htmlFor="guest-name" className="mb-2 block text-base font-medium text-foreground">
                            Room Name
                        </Label>
                        <Input
                            id="room-name"
                            value={roomName}
                            onChange={(e) => !isReadOnly && setRoomName(e.target.value)}
                            placeholder="e.g. James Thornton"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div>
                        <Label htmlFor="testimonial-text" className="mb-2 block text-base font-medium text-foreground">
                            Facilities
                        </Label>

                        {isReadOnly ? (
                            <div
                                className="min-h-40 w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-base text-foreground prose prose-sm max-w-none [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:ml-4"
                               // dangerouslySetInnerHTML={{ __html: facilities }}
                            >
                                
                            </div>
                        ) : (
                        <Input
                            id="facilities"
                            value={facilities}
                            onChange={(e) => !isReadOnly && setFacilities(e.target.value.split("\n"))}
                            placeholder="e.g. James Thornton"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                        )}
                    </div>

                    <div>
                        <Label className="mb-2 block text-base font-medium text-foreground">
                            Guest Photo
                        </Label>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/jpg"
                            className="hidden"
                            onChange={handleFileChange}
                            disabled={isReadOnly}
                        />

                        {roomPhotoPreview ? (
                            <div className="relative overflow-hidden rounded-md border border-border">
                                <img
                                    src={roomPhotoPreview}
                                    alt="Guest photo"
                                    className="h-32 w-full object-cover"
                                />
                                {!isReadOnly && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRoomPhoto(null)
                                            setRoomPhotoPreview(undefined)
                                        }}
                                        className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
                                        aria-label="Remove photo"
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
                                className="flex h-24 w-full flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/20 px-4 text-center transition-colors hover:bg-muted/30 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
                                <span className="text-sm text-foreground">Click or drag and drop to upload a file</span>
                                <span className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</span>
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-10 min-w-32 text-base"
                        onClick={() => onOpenChange(false)}
                    >
                        {isReadOnly ? "Close" : cancelLabel}
                    </Button>

                    {!isReadOnly && (
                        <Button
                            type="button"
                            className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5"
                            onClick={() => {
                                void handleSubmit()
                            }}
                            disabled={!roomName.trim() || !facilities || isSaving}
                        >
                            {isSaving ? "Saving..." : submitLabel}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
