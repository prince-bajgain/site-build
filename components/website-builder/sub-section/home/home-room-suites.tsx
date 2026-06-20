"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"

import Pagination from "@/components/common/pagination"
import {
    // createRoomFacilityItem,
    createRoomType,
    // deleteRoomFacilityItem,
    // deleteRoomImage,
    deleteRoomType,
    // getRoomFacilityItems,
    // getRoomImages,
    getRoomTypeById,
    getRoomTypes,
    // updateRoomFacilityItem,
    updateRoomType,
} from "@/services/client/website-builder/rooms/room-type.api"
import { RoomImageApiItem, RoomTypeApiItem } from "@/types/client/website-builder/room-categories.types"
import RoomTypesTable from "../../builders/home-builder/room-types-table"
import RoomTypeModal, { type RoomTypeFormValues, type RoomTypeModalValue } from "../../modals/home-modal/room-type-modal"

type ModalMode = "add" | "view" | "edit"

interface RoomSuitesSectionProps {
    openAddModalSignal?: number
}

type RoomTypeAggregate = {
    roomType: RoomTypeApiItem
    // facilities: RoomFacilityItemApiItem[]
    imageUrl: string | null
}

let cachedRoomTypes: RoomTypeApiItem[] | null = null
// const cachedFacilityItems: RoomFacilityItemApiItem[] | null = null
// let cachedRoomImages: RoomImageApiItem[] | null = null

export default function RoomSuitesSection({ openAddModalSignal }: RoomSuitesSectionProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState<ModalMode>("add")
    const [selectedRoom, setSelectedRoom] = useState<RoomTypeModalValue | null>(null)
    const [roomTypes, setRoomTypes] = useState<RoomTypeApiItem[]>(() => cachedRoomTypes ?? [])
    // const [facilityItems, setFacilityItems] = useState<RoomFacilityItemApiItem[]>(() => cachedFacilityItems ?? [])
    // const [roomImages, setRoomImages] = useState<RoomImageApiItem[]>(() => cachedRoomImages ?? [])
    const [isLoading, setIsLoading] = useState(
        () => cachedRoomTypes === null // || cachedRoomImages === null, // || cachedFacilityItems === null ,
    )
    const [isSaving, setIsSaving] = useState(false)
    const lastHandledSignalRef = useRef<number | undefined>(openAddModalSignal)

    const loadRoomData = useCallback(async () => {
        setIsLoading(true)

        try {
            const [fetchedRoomTypes ] = await Promise.all([
                getRoomTypes(),
                // getRoomFacilityItems(),
                // getRoomImages(),
            ])

            cachedRoomTypes = fetchedRoomTypes
            // cachedFacilityItems = fetchedFacilityItems
            // cachedRoomImages = fetchedRoomImages

            setRoomTypes(fetchedRoomTypes)
            // setFacilityItems(fetchedFacilityItems)
            // setRoomImages(fetchedRoomImages)
        } catch (error) {
            console.error("Failed to load room type data:", error)
            toast.error("Failed to load room types")
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        if (cachedRoomTypes ) {
            setRoomTypes(cachedRoomTypes)
            // setFacilityItems(cachedFacilityItems)
            // setRoomImages(cachedRoomImages)
            setIsLoading(false)
            return
        }

        void loadRoomData()
    }, [loadRoomData])

    useEffect(() => {
        if (
            typeof openAddModalSignal === "number" &&
            openAddModalSignal > 0 &&
            openAddModalSignal !== lastHandledSignalRef.current
        ) {
            setModalMode("add")
            setSelectedRoom(null)
            setModalOpen(true)
        }

        lastHandledSignalRef.current = openAddModalSignal
    }, [openAddModalSignal])

    const itemsPerPage = 8
    const roomTypeAggregates = useMemo<RoomTypeAggregate[]>(() => {
        return roomTypes.map((roomType) => {
            // const typeFacilities = facilityItems.filter((item) => item.category === roomType.id)
            // const typeImage = roomImages.find((image) => image.room === roomType.id)

            return {
                roomType,
                imageUrl: roomType.image ?? null,
            }
        })
    }, [roomTypes])

    const totalPages = Math.max(1, Math.ceil(roomTypeAggregates.length / itemsPerPage))

    const paginatedRoomTypes = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return roomTypeAggregates.slice(start, start + itemsPerPage)
    }, [roomTypeAggregates, currentPage])

    const mapToModalValue = useCallback((aggregate: RoomTypeAggregate): RoomTypeModalValue => {
        return {
            id: String(aggregate.roomType.id),
            roomName: aggregate.roomType.name,
            room_counts: aggregate.roomType.room_counts || 0,
            price: String(aggregate.roomType.starting_price),
            // facilities: aggregate.facilities.map((item) => item.name),
            roomPhotoUrl: aggregate.imageUrl,
        }
    }, [])

    const normalizeFacilityNames = (values: string[]) => {
        const deduped = new Set<string>()
        const normalized: string[] = []

        values.forEach((value) => {
            const next = value.trim()
            if (!next) return

            const key = next.toLowerCase()
            if (deduped.has(key)) return

            deduped.add(key)
            normalized.push(next)
        })

        return normalized
    }

    const handleAddRoomType = async (values: RoomTypeFormValues) => {
        // const nextFacilities = normalizeFacilityNames(values.facilities)

        // if (nextFacilities.length === 0) {
        //     toast.error("Please add at least one facility")
        //     return
        // }

        setIsSaving(true)

        try {
            const createdRoomType = await createRoomType({
                name: values.roomName,
                startingPrice: values.price,
                image: values.roomPhoto,
            })

            // await Promise.all(
            //     nextFacilities.map((name) =>
            //         createRoomFacilityItem({
            //             name,
            //             category: createdRoomType.id,
            //         }),
            //     ),
            // )

            await loadRoomData()
            toast.success("Room type created successfully")
        } catch (error) {
            console.error("Failed to create room type:", error)
            toast.error("Failed to create room type")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleUpdateRoomType = async (id: string, values: RoomTypeFormValues) => {
        const numericId = Number(id)
        // const nextFacilities = normalizeFacilityNames(values.facilities)

        // if (nextFacilities.length === 0) {
        //     toast.error("Please add at least one facility")
        //     return
        // }

        setIsSaving(true)

        try {
            await updateRoomType(numericId, {
                name: values.roomName,
                startingPrice: values.price,
                image: values.roomPhoto,
            })

            await loadRoomData()
            toast.success("Room type updated successfully")
        } catch (error) {
            console.error("Failed to update room type:", error)
            toast.error("Failed to update room type")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleViewDetails = async (id: string) => {
        try {
            const numericId = Number(id)
            const roomType = await getRoomTypeById(numericId)
            // const matchingFacilities = facilityItems.filter((item) => item.category === numericId)
            // const matchingImage = roomImages.find((image) => image.room === numericId)

            setSelectedRoom(
                mapToModalValue({
                    roomType,
                    imageUrl: roomType.image ?? null,
                    // facilities: matchingFacilities,
                    // imageUrl: roomType.image ?? matchingImage?.image ?? null,
                }),
            )
            setModalMode("view")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to fetch room type details:", error)
            toast.error("Failed to load room type details")
        }
    }

    const handleEditDetails = async (id: string) => {
        try {
            const numericId = Number(id)
            const roomType = await getRoomTypeById(numericId)
            // const matchingFacilities = facilityItems.filter((item) => item.category === numericId)
            // const matchingImage = roomImages.find((image) => image.room === numericId)

            setSelectedRoom(
                mapToModalValue({
                    roomType,
                    imageUrl: roomType.image ?? null,
                    // facilities: matchingFacilities,
                    // imageUrl: roomType.image ?? matchingImage?.image ?? null,
                }),
            )
            setModalMode("edit")
            setModalOpen(true)
        } catch (error) {
            console.error("Failed to fetch room type details:", error)
            toast.error("Failed to load room type details")
        }
    }

    const handleMoveToTrash = async (id: string) => {
        const numericId = Number(id)
        setIsSaving(true)

        try {
            // const imagesToDelete = roomImages.filter((image) => image.room === numericId)
            // const facilitiesToDelete = facilityItems.filter((item) => item.category === numericId)

            // await Promise.all([
            //      ...imagesToDelete.map((image) => deleteRoomImage(image.id)),
            //      ...facilitiesToDelete.map((item) => deleteRoomFacilityItem(item.id)),
            // ])

            await deleteRoomType(numericId)
            await loadRoomData()
            toast.success("Room type moved to trash")
        } catch (error) {
            console.error("Failed to delete room type:", error)
            toast.error("Failed to delete room type")
        } finally {
            setIsSaving(false)
        }
    }

    const toggleVisibility = async (id: string) => {
        const numericId = Number(id)
        const existingRoomType = roomTypes.find((item) => item.id === numericId)
        if (!existingRoomType) return

        const nextVisibility = !(existingRoomType.is_visible ?? true)

        setRoomTypes((previous) =>
            previous.map((item) =>
                item.id === numericId ? { ...item, is_visible: nextVisibility } : item,
            ),
        )

        try {
            const updated = await updateRoomType(numericId, { isVisible: nextVisibility })
            setRoomTypes((previous) =>
                previous.map((item) => (item.id === numericId ? updated : item)),
            )
            toast.success("Room type visibility updated")
        } catch (error) {
            console.error("Failed to update room type visibility:", error)
            setRoomTypes((previous) =>
                previous.map((item) =>
                    item.id === numericId
                        ? { ...item, is_visible: existingRoomType.is_visible ?? true }
                        : item,
                ),
            )
            toast.error("Failed to update room type visibility")
        }
    }

    if (isLoading) {
        return (
            <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
                Loading room types...
            </div>
        )
    }

    return (
        <>
            <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
                <RoomTypesTable
                    rooms={paginatedRoomTypes.map((entry) => ({
                        id: String(entry.roomType.id),
                        roomName: entry.roomType.name,
                        roomType: entry.roomType.slug,
                        roomNumber: entry.roomType.slug,
                        price: String(entry.roomType.starting_price),
                        // facilities: entry.facilities.map((item) => item.name),
                        imageUrl: entry.imageUrl,
                        visibleOnSite: entry.roomType.is_visible ?? true,
                        floor: "",
                        capacity: "",
                    }))}
                    onToggleVisibility={toggleVisibility}
                    onViewDetails={handleViewDetails}
                    onEditDetails={handleEditDetails}
                    onMoveToTrash={handleMoveToTrash}
                />

                <div className="flex items-center justify-center border-t border-border py-3">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <RoomTypeModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={modalMode}
                room={selectedRoom ?? undefined}
                onAdd={handleAddRoomType}
                onUpdate={handleUpdateRoomType}
                isSaving={isSaving}
            />

        </>
    )
}
