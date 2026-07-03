"use client"

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react"
import { Loader2, Upload, X } from "lucide-react"
import { toast } from "sonner"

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
    room_counts: number
    // facilities: string[]
    roomPhoto: File | null
}

export type RoomTypeModalValue = {
    id: string
    roomName: string
    price: string
    room_counts: number
    // facilities: string[]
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

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/jpg"]

type FormErrors = {
    roomName?: string
    price?: string
    roomCounts?: string
    roomPhoto?: string
}

// Maps backend field names (e.g. Django REST Framework style) to local form fields.
// Add any additional aliases here as the API evolves.
const BACKEND_FIELD_MAP: Record<string, keyof FormErrors> = {
    room_name: "roomName",
    roomName: "roomName",
    starting_price: "price",
    price: "price",
    room_counts: "roomCounts",
    roomCounts: "roomCounts",
    room_photo: "roomPhoto",
    roomPhoto: "roomPhoto",
    image: "roomPhoto",
}

// Backend error payloads commonly look like:
//   { "starting_price": ["A valid integer is required."], "non_field_errors": [...] }
// or wrapped under "errors" / "response.data" depending on the client. This normalizes
// all of those shapes into a flat Record<string, string[]>.
const extractBackendErrors = (error: unknown): Record<string, string[]> | null => {
    if (!error || typeof error !== "object") return null

    const candidate =
        (error as any)?.response?.data ??
        (error as any)?.data ??
        (error as any)?.errors ??
        error

    if (!candidate || typeof candidate !== "object") return null

    const normalized: Record<string, string[]> = {}
    let hasFieldErrors = false

    for (const [key, value] of Object.entries(candidate)) {
        if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
            normalized[key] = value
            hasFieldErrors = true
        } else if (typeof value === "string") {
            normalized[key] = [value]
            hasFieldErrors = true
        }
    }

    return hasFieldErrors ? normalized : null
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
    const [roomCounts, setRoomCounts] = useState<number | null>(null);
    const [facilities, setFacilities] = useState<string[]>([""])
    const [roomPhoto, setRoomPhoto] = useState<File | null>(null)
    const [roomPhotoPreview, setRoomPhotoPreview] = useState<string | undefined>(undefined)
    const [errors, setErrors] = useState<FormErrors>({})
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
            setRoomCounts(null)
            setRoomPhoto(null)
            setRoomPhotoPreview(undefined)
            setErrors({})
            return
        }

        setRoomName(room?.roomName || "")
        setRoomCounts(room?.room_counts || null)
        setPrice(room?.price || "")
        // setFacilities(room?.facilities.length ? room.facilities : [""])
        setRoomPhoto(null)
        setRoomPhotoPreview(room?.roomPhotoUrl || undefined)
        setErrors({})
    }, [open, room, mode])

    const facilityCount = useMemo(() => normalizeFacilities(facilities).length, [facilities])

    // Clears the error for a single field once the user starts fixing it
    const clearError = (field: keyof FormErrors) => {
        setErrors((prev) => {
            if (!prev[field]) return prev
            const next = { ...prev }
            delete next[field]
            return next
        })
    }

    const validateFile = (file: File): string | null => {
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
            return "Only PNG or JPEG images are allowed."
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
            return "Image must be smaller than 5 MB."
        }
        return null
    }

    const validate = (): FormErrors => {
        const nextErrors: FormErrors = {}

        const trimmedName = roomName.trim()
        if (!trimmedName) {
            nextErrors.roomName = "Room type name is required."
        } else if (trimmedName.length < 2) {
            nextErrors.roomName = "Room type name must be at least 2 characters."
        }

        const trimmedPrice = price.trim()
        if (!trimmedPrice) {
            nextErrors.price = "Starting price is required."
        } else {
            const priceValue = Number(trimmedPrice)
            if (Number.isNaN(priceValue) || !Number.isFinite(priceValue)) {
                nextErrors.price = "Starting price must be a valid number."
            } else if (priceValue <= 0) {
                nextErrors.price = "Starting price must be greater than 0."
            }
        }

        if (roomCounts === null || roomCounts === undefined || Number.isNaN(roomCounts)) {
            nextErrors.roomCounts = "Room count is required."
        } else if (!Number.isInteger(roomCounts)) {
            nextErrors.roomCounts = "Room count must be a whole number."
        } else if (roomCounts <= 0) {
            nextErrors.roomCounts = "Room count must be greater than 0."
        }

        if (roomPhoto) {
            const fileError = validateFile(roomPhoto)
            if (fileError) {
                nextErrors.roomPhoto = fileError
            }
        }

        return nextErrors
    }

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const fileError = validateFile(file)
        if (fileError) {
            setErrors((prev) => ({ ...prev, roomPhoto: fileError }))
            toast.error(fileError)
            if (fileInputRef.current) {
                fileInputRef.current.value = ""
            }
            return
        }

        clearError("roomPhoto")
        setRoomPhoto(file)

        const reader = new FileReader()
        reader.onload = (readerEvent) => {
            const result = readerEvent.target?.result
            if (typeof result === "string") {
                setRoomPhotoPreview(result)
            }
        }
        reader.onerror = () => {
            toast.error("Failed to read the selected image. Please try again.")
        }
        reader.readAsDataURL(file)

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    // const handleAddFacility = () => {
    //     setFacilities((prev) => [...prev, ""])
    // }

    // const handleFacilityChange = (index: number, value: string) => {
    //     setFacilities((prev) => prev.map((item, itemIndex) => (itemIndex === index ? value : item)))
    // }

    // const handleRemoveFacility = (index: number) => {
    //     setFacilities((prev) => {
    //         const nextFacilities = prev.filter((_, itemIndex) => itemIndex !== index)
    //         return nextFacilities.length > 0 ? nextFacilities : [""]
    //     })
    // }

    const handleSubmit = async () => {
        const nextErrors = validate()
        setErrors(nextErrors)

        if (Object.keys(nextErrors).length > 0) {
            const firstError = Object.values(nextErrors)[0]
            toast.error(firstError || "Please fix the errors in the form.")
            return
        }

        const nextRoomName = roomName.trim()
        const nextPrice = price.trim()
        // const nextFacilities = normalizeFacilities(facilities)

        const values: RoomTypeFormValues = {
            roomName: nextRoomName,
            price: nextPrice,
            room_counts: Number(roomCounts),
            // facilities: nextFacilities,
            roomPhoto,
        }

        try {
            if (mode === "add") {
                await onAdd?.(values)
                toast.success("Room type added successfully.")
            } else if (mode === "edit" && room?.id) {
                await onUpdate?.(room.id, values)
                toast.success("Room type updated successfully.")
            }

            onOpenChange(false)
        } catch (error) {
            const backendErrors = extractBackendErrors(error)

            if (backendErrors) {
                const fieldErrors: FormErrors = {}
                const generalMessages: string[] = []

                for (const [field, messages] of Object.entries(backendErrors)) {
                    const mappedField = BACKEND_FIELD_MAP[field]
                    const message = messages[0]
                    if (mappedField) {
                        fieldErrors[mappedField] = message
                    } else {
                        generalMessages.push(message)
                    }
                }

                setErrors((prev) => ({ ...prev, ...fieldErrors }))

                const allMessages = [
                    ...Object.values(fieldErrors),
                    ...generalMessages,
                ].filter(Boolean) as string[]

                if (allMessages.length > 0) {
                    allMessages.forEach((message) => toast.error(message))
                } else {
                    toast.error("Please fix the errors in the form.")
                }
                return
            }

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong while saving the room type. Please try again."
            )
        }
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


                    <div className="space-y-2">
                        <Label htmlFor="room-type-name" className="block text-sm font-medium text-foreground">
                            Room Type Name
                        </Label>
                        <Input
                            id="room-type-name"
                            value={roomName}
                            onChange={(event) => {
                                if (isReadOnly) return
                                setRoomName(event.target.value)
                                clearError("roomName")
                            }}
                            placeholder="Enter room type name"
                            disabled={isReadOnly}
                            aria-invalid={Boolean(errors.roomName)}
                            className={`h-11 text-base ${errors.roomName ? "border-destructive focus-visible:ring-destructive" : ""
                                }`}
                        />
                        {errors.roomName && (
                            <p className="text-sm text-destructive">{errors.roomName}</p>
                        )}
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
                                onChange={(event) => {
                                    if (isReadOnly) return
                                    setPrice(event.target.value)
                                    clearError("price")
                                }}
                                placeholder="5000"
                                disabled={isReadOnly}
                                aria-invalid={Boolean(errors.price)}
                                className={`h-11 pl-12 text-base ${errors.price ? "border-destructive focus-visible:ring-destructive" : ""
                                    }`}
                            />
                        </div>
                        {errors.price && (
                            <p className="text-sm text-destructive">{errors.price}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="room-counts"
                            className="block text-sm font-medium text-foreground"
                        >
                            Room Counts
                        </Label>

                        <Input
                            id="room-counts"
                            type="number"
                            min={0}
                            value={roomCounts ?? ""}
                            onChange={(e) => {
                                if (isReadOnly) return
                                const rawValue = e.target.value
                                setRoomCounts(rawValue === "" ? null : Number(rawValue))
                                clearError("roomCounts")
                            }}
                            placeholder="10"
                            disabled={isReadOnly}
                            aria-invalid={Boolean(errors.roomCounts)}
                            className={`h-11 text-base ${errors.roomCounts ? "border-destructive focus-visible:ring-destructive" : ""
                                }`}
                        />
                        {errors.roomCounts && (
                            <p className="text-sm text-destructive">{errors.roomCounts}</p>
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
                            <div
                                className={`relative overflow-hidden rounded-md border bg-muted/20 ${errors.roomPhoto ? "border-destructive" : "border-border"
                                    }`}
                            >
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
                                            clearError("roomPhoto")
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
                                className={`flex h-44 w-full flex-col items-center justify-center rounded-md border border-dashed bg-muted/10 px-4 text-center transition-colors hover:bg-muted/20 ${errors.roomPhoto ? "border-destructive" : "border-border"
                                    }`}
                            >
                                <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
                                <span className="text-sm text-foreground">Click or drag and drop to upload a file</span>
                                <span className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</span>
                            </button>
                        )}
                        {errors.roomPhoto && (
                            <p className="text-sm text-destructive">{errors.roomPhoto}</p>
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
                            disabled={isSaving}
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