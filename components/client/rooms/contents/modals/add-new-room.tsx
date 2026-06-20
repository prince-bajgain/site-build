"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import type { ChangeEvent } from "react"
import { Upload, X } from "lucide-react"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import FacilityCard from "@/components/website-builder/builders/home-builder/facility-card"
import { getRoomFloors, type RoomFloorApiItem } from "@/services/client/website-builder/rooms/room-floor.api"
import {
    getRoomFacilityCategories,
    type RoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api"
import {
    getRoomFacilityItems,
    type RoomFacilityItemApiItem,
} from "@/services/client/website-builder/rooms/room-facility-item.api"
import { getRoomTypes } from "@/services/client/website-builder/rooms/room-type.api"
import type { RoomTypeApiItem } from "@/types/client/website-builder/room-categories.types"
import { createRoom, uploadOtherImage } from "@/services/client/website-builder/rooms/room.api"
import { getRestaurantMenuItems, type RestaurantMenuItem } from "@/services/client/website-builder/restro-menu.api"

type AddNewRoomModalProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: () => void
}

// Interface to keep track of file alongside its safe preview URL
interface PreviewFile {
    id: string;
    file: File;
    url: string;
}

export function AddNewRoomModal({ open, onOpenChange, onSuccess }: AddNewRoomModalProps) {
    const [roomName, setRoomName] = useState("")
    const [roomNumber, setRoomNumber] = useState("")
    // const [roomStatus, setRoomStatus] = useState("")
    const [roomType, setRoomType] = useState("")
    const [floor, setFloor] = useState("")
    const [capacity, setCapacity] = useState("")
    const [price, setPrice] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedFacilities, setSelectedFacilities] = useState<string[]>([])
    const [roomTypes, setRoomTypes] = useState<RoomTypeApiItem[]>([])
    const [floors, setFloors] = useState<RoomFloorApiItem[]>([])
    const [facilityCategories, setFacilityCategories] = useState<RoomFacilityCategory[]>([])
    const [facilityItems, setFacilityItems] = useState<RoomFacilityItemApiItem[]>([])
    const [menuItems, setMenuItems] = useState<RestaurantMenuItem[]>([])
    const [selectedMenuItems, setSelectedMenuItems] = useState<string[]>([])
    const [isLoadingOptions, setIsLoadingOptions] = useState(false)
    
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null)
    
    // Manage multiple other images cleanly with generated object URLs
    const [otherImages, setOtherImages] = useState<PreviewFile[]>([])

    const imageInputRef = useRef<HTMLInputElement>(null)
    const otherImageInputRef = useRef<HTMLInputElement>(null)

    // Handle Main Image preview lifecycle
    useEffect(() => {
        let objectUrl: string | null = null

        if (imageFile) {
            objectUrl = URL.createObjectURL(imageFile)
            setImagePreviewUrl(objectUrl)
        }

        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl)
            }
        }
    }, [imageFile])

    // Cleanup Other Images object URLs when modal unmounts or elements change
    useEffect(() => {
        return () => {
            otherImages.forEach(img => URL.revokeObjectURL(img.url))
        }
    }, [])

    useEffect(() => {
        if (!open) return

        let isMounted = true

        const loadOptions = async () => {
            setIsLoadingOptions(true)
            try {
                const [fetchedRoomTypes, fetchedFloors, fetchedFacilityCategories, fetchedFacilityItems, fetchedMenuItems] = await Promise.all([
                    getRoomTypes(),
                    getRoomFloors(),
                    getRoomFacilityCategories(),
                    getRoomFacilityItems(),
                    getRestaurantMenuItems(),
                ])

                if (!isMounted) return

                setRoomTypes(fetchedRoomTypes)
                setFloors(fetchedFloors)
                setFacilityCategories(fetchedFacilityCategories)
                setFacilityItems(fetchedFacilityItems)
                setMenuItems(fetchedMenuItems)
            } catch (error) {
                console.error("Failed to load room modal options:", error)
                showAppToast({
                    title: "Failed to load room options",
                    subtitle: "Please try again",
                })
            } finally {
                if (isMounted) {
                    setIsLoadingOptions(false)
                }
            }
        }

        void loadOptions()

        return () => {
            isMounted = false
        }
    }, [open])

    const facilityGroups = useMemo(() => {
        return facilityCategories
            .map((category) => ({
                category,
                items: facilityItems.filter((item) => item.category === category.id),
            }))
            .filter((group) => group.items.length > 0)
    }, [facilityCategories, facilityItems])

    const uncategorizedFacilities = useMemo(() => {
        const knownCategoryIds = new Set(facilityCategories.map((category) => category.id))
        return facilityItems.filter((item) => !knownCategoryIds.has(item.category))
    }, [facilityCategories, facilityItems])

    const toggleFacility = (facility: string) => {
        setSelectedFacilities((prev) =>
            prev.includes(facility) ? prev.filter((item) => item !== facility) : [...prev, facility]
        )
    }

    const toggleMenuItem = (menuItem: string) => {
        setSelectedMenuItems((prev) =>
            prev.includes(menuItem) ? prev.filter((item) => item !== menuItem) : [...prev, menuItem]
        )
    }

    const resetForm = () => {
        setRoomName("")
        setRoomNumber("")
        setCapacity("")
        setPrice("")
        // setRoomStatus("")
        setRoomType("")
        setFloor("")
        setSelectedFacilities([])
        setSelectedMenuItems([])
        
        // Safely revoke all multiple image URLs on clear
        otherImages.forEach(img => URL.revokeObjectURL(img.url))
        setOtherImages([])
        
        setImageFile(null)
        setImagePreviewUrl(null)

        if (imageInputRef.current) imageInputRef.current.value = ""
        if (otherImageInputRef.current) otherImageInputRef.current.value = ""
    }

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setImageFile(file)
        e.target.value = ""
    }

    const handleOtherImagesChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files) return

        const newPreviewFiles = Array.from(files).map((file) => ({
            id: crypto.randomUUID(),
            file,
            url: URL.createObjectURL(file), // Stored securely to prevent memory leaks/re-renders
        }))

        setOtherImages((prev) => [...prev, ...newPreviewFiles])
        e.target.value = ""
    }

    const removeOtherImage = (idToRemove: string, urlToRemove: string) => {
        URL.revokeObjectURL(urlToRemove) // Avoid leaks
        setOtherImages((prev) => prev.filter((img) => img.id !== idToRemove))
    }

    const handleModalOpenChange = (nextOpen: boolean) => {
        if (!nextOpen) {
            resetForm()
        }
        onOpenChange(nextOpen)
    }

    const handleSubmit = async () => {
        if (!roomName || !roomType || !floor || !price || !capacity || !roomNumber) {
            showAppToast({
                title: "Validation Error",
                subtitle: "Please fill in all required fields",
            })
            return
        }

        setIsSubmitting(true)
        try {
            const newRoom = await createRoom({
                name: roomName,
                room_type: roomType,
                floor: floor,
                price: Number(price),
                main_image: imageFile ?? null,
                facilities: selectedFacilities,
                menu_items: selectedMenuItems,
                capacity: capacity,
                room_number: roomNumber
            })

            await Promise.all(
                otherImages.map((img) =>
                    uploadOtherImage({
                        room: newRoom.id,
                        image: img.file,
                    })
                )
            )

            showAppToast({
                title: "Room Added",
                subtitle: "New room was added successfully",
            })
            handleModalOpenChange(false)
            if (typeof window !== "undefined") {
                window.dispatchEvent(new Event("rooms-changed"))
            }
            if (onSuccess) {
                onSuccess()
            }
        } catch (error) {
            console.error("Failed to create room:", error)
            showAppToast({
                title: "Error",
                subtitle: "Failed to create room",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleModalOpenChange}>
            <DialogContent
                className="max-h-[90vh] max-w-[calc(100%-2rem)] gap-3 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-4xl sm:p-5"
                showCloseButton
                onOpenAutoFocus={(e) => e.preventDefault()}
            >
                <DialogHeader className="gap-0 border-b border-border pb-3">
                    <DialogTitle className="text-2xl font-semibold text-foreground">Add New Room</DialogTitle>
                    <DialogDescription className="sr-only">Add a room and configure room facilities.</DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Room Info Section */}
                    <section className="space-y-3">
                        <h3 className="text-sm font-medium text-neutral-9">Room Information</h3>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-1 sm:col-span-2">
                                <label className="text-xs text-muted-foreground">Room Name</label>
                                <Input
                                    className="h-10 rounded-none"
                                    placeholder="Enter Room Name"
                                    value={roomName}
                                    onChange={(e) => setRoomName(e.target.value)}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Room Number</label>
                                <Input
                                    className="h-10 rounded-none"
                                    placeholder="Enter Room Number"
                                    value={roomNumber}
                                    onChange={(e) => setRoomNumber(e.target.value)}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Floor</label>
                                <Select value={floor} onValueChange={setFloor}>
                                    <SelectTrigger className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0">
                                        <SelectValue placeholder="Choose floor" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {isLoadingOptions ? (
                                            <SelectItem value="loading" disabled>Loading floors...</SelectItem>
                                        ) : (
                                            floors.map((item) => (
                                                <SelectItem key={item.id} value={String(item.id)}>
                                                    {item.name}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Room Type</label>
                                <Select value={roomType} onValueChange={setRoomType}>
                                    <SelectTrigger className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0">
                                        <SelectValue placeholder="Choose room type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {isLoadingOptions ? (
                                            <SelectItem value="loading" disabled>Loading room types...</SelectItem>
                                        ) : (
                                            roomTypes.map((item) => (
                                                <SelectItem key={item.id} value={String(item.id)}>
                                                    {item.name}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Status</label>
                                <Select value={roomStatus} onValueChange={setRoomStatus}>
                                    <SelectTrigger className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0">
                                        <SelectValue placeholder="Choose current status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="available">Available</SelectItem>
                                        <SelectItem value="maintenance">Under Maintenance</SelectItem>
                                        <SelectItem value="reserved">Reserved</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div> */}

                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Max Occupancy</label>
                                <Input
                                    className="h-10 rounded-none"
                                    type="number"
                                    placeholder="Enter maximum occupancy"
                                    value={capacity}
                                    onChange={(e) => setCapacity(e.target.value)}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Room Price (Per Night)</label>
                                <Input
                                    className="h-10 rounded-none"
                                    type="number"
                                    placeholder="Enter room price per night"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Main Image Section */}
                    <section className="space-y-2">
                        <div>
                            <label className="text-sm font-medium text-foreground block mb-2">Room Main Image</label>
                            <input
                                ref={imageInputRef}
                                type="file"
                                accept="image/png,image/jpeg,image/jpg"
                                className="hidden"
                                onChange={handleFileChange}
                            />

                            {imagePreviewUrl ? (
                                <div className="relative overflow-hidden rounded-md border border-border">
                                    <img
                                        src={imagePreviewUrl}
                                        alt="Main preview"
                                        className="h-32 w-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setImageFile(null)
                                            setImagePreviewUrl(null)
                                        }}
                                        className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
                                        aria-label="Remove image"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => imageInputRef.current?.click()}
                                    className="flex min-h-32 w-full cursor-pointer flex-col items-center justify-center border border-dashed border-border p-6 transition-colors hover:border-foreground/50"
                                >
                                    <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
                                    <p className="text-center text-sm text-foreground">Click to upload main display image</p>
                                    <p className="mt-1 text-center text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
                                </button>
                            )}
                        </div>
                    </section>

                    {/* Other Images Multi-Upload Grid Section */}
                    <section className="space-y-2">
                        <div>
                            <label className="text-sm font-medium text-foreground block mb-2">Other Room Gallery Images</label>
                            <input
                                ref={otherImageInputRef}
                                type="file"
                                multiple
                                accept="image/png,image/jpeg,image/jpg"
                                className="hidden"
                                onChange={handleOtherImagesChange}
                            />

                            {/* Clean fluid grid structure layout */}
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                                {otherImages.map((img) => (
                                    <div key={img.id} className="group relative aspect-square w-full overflow-hidden border border-border rounded-md">
                                        <img
                                            src={img.url}
                                            alt="gallery preview"
                                            className="h-full w-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeOtherImage(img.id, img.url)}
                                            className="absolute right-1 top-1 rounded-sm bg-white/90 p-1 text-foreground shadow opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}

                                {/* Always visible small grid upload action module trigger */}
                                <button
                                    type="button"
                                    onClick={() => otherImageInputRef.current?.click()}
                                    className="flex aspect-square w-full cursor-pointer flex-col items-center justify-center border border-dashed border-border p-2 transition-colors hover:border-foreground/50 rounded-md bg-neutral-50"
                                >
                                    <Upload className="mb-1 h-5 w-5 text-muted-foreground" />
                                    <span className="text-center text-xs font-medium text-foreground">Add Image</span>
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Dynamic Amenities / Facilities Mapping Checklist UI */}
                    <div className="space-y-3 border-t border-border pt-3">
                        {facilityGroups.map((group) => (
                            <section key={group.category.id} className="space-y-2">
                                <h3 className="text-sm font-medium text-neutral-9">{group.category.name}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((facility) => {
                                        const isSelected = selectedFacilities.includes(String(facility.id))
                                        return (
                                            <FacilityCard
                                                key={facility.id}
                                                label={facility.name}
                                                selected={isSelected}
                                                onClick={() => toggleFacility(String(facility.id))}
                                            />
                                        )
                                    })}
                                </div>
                            </section>
                        ))}

                        {!isLoadingOptions && facilityGroups.length === 0 && uncategorizedFacilities.length > 0 && (
                            <section className="space-y-2">
                                <h3 className="text-sm font-medium text-neutral-9">Facilities</h3>
                                <div className="flex flex-wrap gap-2">
                                    {uncategorizedFacilities.map((facility) => {
                                        const isSelected = selectedFacilities.includes(String(facility.id))
                                        return (
                                            <FacilityCard
                                                key={facility.id}
                                                label={facility.name}
                                                selected={isSelected}
                                                onClick={() => toggleFacility(String(facility.id))}
                                            />
                                        )
                                    })}
                                </div>
                            </section>
                        )}

                        {!isLoadingOptions && facilityGroups.length === 0 && uncategorizedFacilities.length === 0 && (
                            <p className="text-sm text-muted-foreground">No facilities available</p>
                        )}

                        {menuItems.length > 0 && (
                            <section className="space-y-2 mt-4">
                                <h3 className="text-sm font-medium text-neutral-9">Room Menu Items</h3>
                                <div className="flex flex-wrap gap-2">
                                    {menuItems.map((menuItem) => {
                                        const isSelected = selectedMenuItems.includes(String(menuItem.id))
                                        return (
                                            <FacilityCard
                                                key={menuItem.id}
                                                label={menuItem.name}
                                                selected={isSelected}
                                                onClick={() => toggleMenuItem(String(menuItem.id))}
                                            />
                                        )
                                    })}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Footer Trigger Operations Toolbar */}
                    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
                        <Button
                            type="button"
                            variant="outline"
                            className="h-10 min-w-24 rounded-none"
                            onClick={() => handleModalOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            className="h-10 min-w-24 rounded-none bg-primary-6 text-white hover:bg-primary-7"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Adding..." : "Add Room"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}