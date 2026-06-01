"use client"

import { Eye, Pencil, Trash2 } from "lucide-react"

import TableActionDropdown from "@/components/common/table-action-dropdown"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import getGuestInitials from "@/utils/guest-initials"

export type RoomTypeRow = {
    id: string
    roomName: string
    roomType: string
    roomNumber: string
    price: string
    // facilities: string[]
    imageUrl: string | null
    visibleOnSite: boolean
    floor: string
    capacity: string
}

type RoomTypesTableProps = {
    rooms: RoomTypeRow[]
    onToggleVisibility: (id: string) => void
    onViewDetails?: (id: string) => void
    onEditDetails?: (id: string) => void
    onMoveToTrash?: (id: string) => void
}

export default function RoomTypesTable({
    rooms,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: RoomTypesTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-3 text-left text-sm font-medium text-muted-foreground">
                        Room Types
                    </TableHead>
                    <TableHead className="h-11 px-3 text-left text-sm font-medium text-muted-foreground">
                        Price
                    </TableHead>
                    {/* <TableHead className="h-11 px-3 text-left text-sm font-medium text-muted-foreground">
                        Facilities
                    </TableHead> */}
                    <TableHead className="h-11 px-3 text-center text-sm font-medium text-muted-foreground">
                        Image
                    </TableHead>
                    <TableHead className="h-11 px-3 text-center text-sm font-medium text-muted-foreground">
                        Visible On Site
                    </TableHead>
                    <TableHead className="h-11 px-3 text-center text-sm font-medium text-muted-foreground">
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {rooms.map((room) => {
                    // const visibleFacilities = room.facilities.slice(0, 3)
                    // const extraFacilities = Math.max(0, room.facilities.length - visibleFacilities.length)

                    return (
                        <TableRow key={room.id} className="align-top">
                            <TableCell className="px-3 py-4 text-left text-sm font-medium text-foreground">
                                <div className="space-y-1">
                                    <div>{room.roomName}</div>
                                    {/* <div className="text-xs text-muted-foreground">{room.roomNumber}</div> */}
                                </div>
                            </TableCell>
                            <TableCell className="px-3 py-4 text-left text-sm font-medium text-foreground">
                                <div className="space-y-1">
                                    <div>Rs {room.price || "0"}</div>
                                    <div className="text-xs text-muted-foreground">Per Night</div>
                                </div>
                            </TableCell>
                            {/* <TableCell className="px-3 py-4 text-left text-sm text-foreground">
                                <div className="space-y-1.5">
                                    <p className="line-clamp-2 text-sm text-foreground">
                                        {visibleFacilities.length > 0 ? visibleFacilities.join(", ") : "-"}
                                    </p>
                                    {extraFacilities > 0 && (
                                        <p className="text-xs text-muted-foreground">+{extraFacilities} more</p>
                                    )}
                                </div>
                            </TableCell> */}
                            <TableCell className="px-3 py-4 text-center">
                                <div className="flex justify-center">
                                    {room.imageUrl ? (
                                        <img
                                            src={room.imageUrl}
                                            alt={`${room.roomName} preview`}
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        <Avatar className="size-10 border-0 bg-primary-5 text-white after:border-0">
                                            <AvatarFallback className="bg-primary-5 text-sm font-medium text-white">
                                                {getGuestInitials(room.roomName)}
                                            </AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="px-3 py-4 text-center">
                                <div className="flex justify-center">
                                    <Switch
                                        className="scale-110"
                                        checked={room.visibleOnSite}
                                        onCheckedChange={() => onToggleVisibility(room.id)}
                                    />
                                </div>
                            </TableCell>
                            <TableCell className="px-3 py-4 text-center">
                                <TableActionDropdown
                                    items={[
                                        {
                                            label: "View Details",
                                            icon: Eye,
                                            onSelect: () => onViewDetails?.(room.id),
                                        },
                                        {
                                            label: "Edit Details",
                                            icon: Pencil,
                                            onSelect: () => onEditDetails?.(room.id),
                                        },
                                        {
                                            label: "Move to Trash",
                                            icon: Trash2,
                                            destructive: true,
                                            onSelect: () => onMoveToTrash?.(room.id),
                                        },
                                    ]}
                                />
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    )
}
