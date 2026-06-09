"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import type { ChangeEvent } from "react"
import { ImagePlus, X } from "lucide-react"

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
import {getRoomFloors, type RoomFloorApiItem } from "@/services/client/website-builder/rooms/room-floor.api"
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
import { createRoom } from "@/services/client/website-builder/rooms/room.api"
import { getRestaurantMenuItems, type RestaurantMenuItem } from "@/services/client/website-builder/restro-menu.api"

type AddNewRoomModalProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess?: () => void
}

const roomFacilityGroups = [
    {
        title: "Room Facilities",
        items: [
            "Free Wi-Fi",
            "Smart TV",
            "Air Conditioning",
            "Mini Bar",
            "Hot Shower",
            "Hair Dryer",
            "Daily Housekeeping",
            "Bathtub",
            "Work desk",
        ],
    },
    {
        title: "Food & Dining",
        items: ["Restaurant", "Bar / Lounge", "Cafe", "In-room Dining", "Banquet Hall"],
    },
    {
        title: "Leisure & Wellness",
        items: ["Swimming Pool", "SPA", "Gym / Fitness Center", "Sauna / Steam Room", "Massage Services"],
    },
    {
        title: "Business & Events",
        items: ["Meeting Rooms", "Conference Hall", "Business Center"],
    },
] as const

export function AddNewRoomModal({ open, onOpenChange, onSuccess }: AddNewRoomModalProps) {
    const [roomName, setRoomName] = useState("")
    const [roomNumber, setRoomNumber] = useState("")
    const [roomStatus, setRoomStatus] = useState("")
    const [roomType, setRoomType] = useState("")
    const [floor, setFloor] = useState("")
    const [capacity, setCapacity] = useState("")
    const [price, setPrice] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedFacilities, setSelectedFacilities] = useState<string[]>([])
    const [selectedImages, setSelectedImages] = useState<File[]>([])
    const [roomTypes, setRoomTypes] = useState<RoomTypeApiItem[]>([])
    const [floors, setFloors] = useState<RoomFloorApiItem[]>([])
    const [facilityCategories, setFacilityCategories] = useState<RoomFacilityCategory[]>([])
    const [facilityItems, setFacilityItems] = useState<RoomFacilityItemApiItem[]>([])
    const [menuItems, setMenuItems] = useState<RestaurantMenuItem[]>([])
    const [selectedMenuItems, setSelectedMenuItems] = useState<string[]>([])
    const [isLoadingOptions, setIsLoadingOptions] = useState(false)
    const imageInputId = useId()
    const imageInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!open) {
            return
        }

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

                if (!isMounted) {
                    return
                }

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
        setRoomStatus("")
        setRoomType("")
        setFloor("")
        setSelectedFacilities([])
        setSelectedMenuItems([])
        setSelectedImages([])

        if (imageInputRef.current) {
            imageInputRef.current.value = ""
        }
    }

    const handleImageSelection = (event: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files ?? [])
        setSelectedImages(files)
    }

    const handleRemoveImage = (imageIndex: number) => {
        setSelectedImages((prev) => prev.filter((_, index) => index !== imageIndex))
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
            await createRoom({
                name: roomName,
                room_type: roomType,
                floor: floor,
                price: Number(price),
                main_image: selectedImages.length > 0 ? selectedImages[0] : null,
                facilities: selectedFacilities,
                menu_items: selectedMenuItems,
                capacity: capacity,
                room_number: roomNumber
            })
            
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
                                            <SelectItem value="loading" disabled>
                                                Loading floors...
                                            </SelectItem>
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
                                            <SelectItem value="loading" disabled>
                                                Loading room types...
                                            </SelectItem>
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

                            <div className="space-y-1">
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
                            </div>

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

                    <section className="space-y-2">
                        <h3 className="text-sm font-medium text-neutral-9">Room Images (You can upload multiple images at a time)</h3>

                        <input
                            id={imageInputId}
                            ref={imageInputRef}
                            type="file"
                            multiple
                            accept="image/png,image/jpeg,image/jpg"
                            onChange={handleImageSelection}
                            className="hidden"
                        />

                        <label
                            htmlFor={imageInputId}
                            className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-border/70 px-4 py-6 text-center"
                        >
                            <ImagePlus className="size-5 text-muted-foreground" />
                            <p className="text-xs text-neutral-8">Click or drag and drop to upload a file</p>
                            <p className="text-[10px] text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
                        </label>

                        {selectedImages.length > 0 && (
                            <div className="space-y-1 rounded-none border border-border/60 px-3 py-2">
                                <p className="text-xs font-medium text-neutral-9">
                                    {selectedImages.length} image{selectedImages.length > 1 ? "s" : ""} selected
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {selectedImages.map((file, index) => (
                                        <div
                                            key={`${file.name}-${file.size}-${file.lastModified}`}
                                            className="flex max-w-52 items-center gap-1 rounded-none border border-border/60 bg-muted pl-2 pr-1 py-0.5"
                                            title={file.name}
                                        >
                                            <span className="truncate text-[11px] text-muted-foreground">{file.name}</span>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveImage(index)}
                                                className="inline-flex size-4 items-center justify-center rounded-none text-muted-foreground transition-colors hover:bg-border/60 hover:text-foreground"
                                                aria-label={`Remove ${file.name}`}
                                            >
                                                <X className="size-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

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
