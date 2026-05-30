"use client"

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react"
import { GripVertical, Loader2, Plus, Upload, X } from "lucide-react"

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

type ModalMode = "add" | "view" | "edit"

export type RoomTypeFormValues = {
    roomName: string
    price: string
    facilities: string[]
    roomPhoto: File | null
}

export type RoomTypeModalValue = {
    id: string
    roomName: string
    price: string
    facilities: string[]
    roomPhotoUrl?: string | null
}

interface RoomTypeModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    mode?: ModalMode
    room?: RoomTypeModalValue
    facilityCategories?: string[]
    onAdd?: (values: RoomTypeFormValues) => Promise<void> | void
    onUpdate?: (id: string, values: RoomTypeFormValues) => Promise<void> | void
    isSaving?: boolean
}

const normalizeFacilities = (values: string[]) => {
    return values.map((value) => value.trim()).filter(Boolean)
}

export default function RoomTypeModal({
    open,
    onOpenChange,
    mode = "add",
    room,
    facilityCategories = [],
    onAdd,
    onUpdate,
    isSaving = false,
}: RoomTypeModalProps) {
    const [roomName, setRoomName] = useState("")
    const [price, setPrice] = useState("")
    const [facilities, setFacilities] = useState<string[]>([""])
    const [roomPhoto, setRoomPhoto] = useState<File | null>(null)
    const [roomPhotoPreview, setRoomPhotoPreview] = useState<string | undefined>(undefined)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const isReadOnly = mode === "view"
    const modalTitle =
        mode === "add"
            ? "Add New Room Type"
            : mode === "edit"
                ? "Edit Room Type"
                : "Room Type Details"

    const submitLabel = mode === "add" ? "Add Room Type" : "Save Changes"
    const cancelLabel = mode === "edit" ? "Discard Changes" : "Cancel"

    useEffect(() => {
        if (!open) {
            setRoomName("")
            setPrice("")
            setFacilities([""])
            setRoomPhoto(null)
            setRoomPhotoPreview(undefined)
            return
        }

        setRoomName(room?.roomName || "")
        setPrice(room?.price || "")
        setFacilities(room?.facilities.length ? room.facilities : [""])
        setRoomPhoto(null)
        setRoomPhotoPreview(room?.roomPhotoUrl || undefined)
    }, [open, room, mode])

    const facilityCount = useMemo(() => normalizeFacilities(facilities).length, [facilities])

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        setRoomPhoto(file)

        const reader = new FileReader()
        reader.onload = (readerEvent) => {
            const result = readerEvent.target?.result
            if (typeof result === "string") {
                setRoomPhotoPreview(result)
            }
        }
        reader.readAsDataURL(file)

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    const handleAddFacility = () => {
        setFacilities((prev) => [...prev, ""])
    }

    const handleFacilityChange = (index: number, value: string) => {
        setFacilities((prev) => prev.map((item, itemIndex) => (itemIndex === index ? value : item)))
    }

    const handleRemoveFacility = (index: number) => {
        setFacilities((prev) => {
            const nextFacilities = prev.filter((_, itemIndex) => itemIndex !== index)
            return nextFacilities.length > 0 ? nextFacilities : [""]
        })
    }

    const handleSubmit = async () => {
        const nextRoomName = roomName.trim()
        const nextPrice = price.trim()
        const nextFacilities = normalizeFacilities(facilities)

        if (!nextRoomName || !nextPrice || nextFacilities.length === 0) {
            return
        }

        const values: RoomTypeFormValues = {
            roomName: nextRoomName,
            price: nextPrice,
            facilities: nextFacilities,
            roomPhoto,
        }

        if (mode === "add") {
            await onAdd?.(values)
        } else if (mode === "edit" && room?.id) {
            await onUpdate?.(room.id, values)
        }

        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto gap-0 p-0 sm:max-w-2xl [&>button:last-child]:hidden">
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
                        <div className="space-y-2">
                            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Available room facility categories
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {facilityCategories.map((category) => (
                                    <span
                                        key={category}
                                        className="rounded-full border border-border bg-muted/30 px-3 py-1 text-xs text-foreground"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="room-type-name" className="block text-sm font-medium text-foreground">
                            Room Type Name
                        </Label>
                        <Input
                            id="room-type-name"
                            value={roomName}
                            onChange={(event) => !isReadOnly && setRoomName(event.target.value)}
                            placeholder="Enter room type name"
                            disabled={isReadOnly}
                            className="h-11 text-base"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="starting-price" className="block text-sm font-medium text-foreground">
                            Starting Price
                        </Label>
                        <div className="relative">
                            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                                NPR
                            </span>
                            <Input
                                id="starting-price"
                                value={price}
                                onChange={(event) => !isReadOnly && setPrice(event.target.value)}
                                placeholder="5000"
                                disabled={isReadOnly}
                                className="h-11 pl-12 text-base"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="block text-sm font-medium text-foreground">
                            Room Facilities
                        </Label>

                        <div className="space-y-2 rounded-md border border-border bg-muted/10 p-3">
                            {facilities.map((facility, index) => (
                                <div key={`${index}-${facility}`} className="flex items-center gap-2">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
                                        <GripVertical className="h-4 w-4" />
                                    </span>
                                    <Input
                                        value={facility}
                                        onChange={(event) => !isReadOnly && handleFacilityChange(index, event.target.value)}
                                        placeholder="Enter room facility"
                                        disabled={isReadOnly}
                                        className="h-11 text-base"
                                    />
                                    {!isReadOnly && (
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveFacility(index)}
                                            className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
                                            aria-label={`Remove facility ${index + 1}`}
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            ))}

                            {!isReadOnly && (
                                <button
                                    type="button"
                                    onClick={handleAddFacility}
                                    className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-dashed border-primary-6/40 bg-background text-sm text-primary-6 transition-colors hover:bg-primary-6/5"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add New Facility
                                </button>
                            )}
                        </div>

                        {facilityCount > 0 && (
                            <p className="text-xs text-muted-foreground">{facilityCount} facility item{facilityCount === 1 ? "" : "s"} configured</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label className="block text-sm font-medium text-foreground">
                            Room Image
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
                            <div className="relative overflow-hidden rounded-md border border-border bg-muted/20">
                                <img
                                    src={roomPhotoPreview}
                                    alt="Room preview"
                                    className="h-44 w-full object-cover"
                                />
                                {!isReadOnly && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRoomPhoto(null)
                                            setRoomPhotoPreview(undefined)
                                        }}
                                        className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
                                        aria-label="Remove room image"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        ) : isReadOnly ? (
                            <div className="flex h-44 items-center justify-center rounded-md border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
                                No image uploaded
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex h-44 w-full flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/10 px-4 text-center transition-colors hover:bg-muted/20"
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
                        className="h-10 min-w-28 text-base"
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
                            disabled={!roomName.trim() || !price.trim() || normalizeFacilities(facilities).length === 0 || isSaving}
                        >
                            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            {isSaving ? "Saving..." : submitLabel}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
