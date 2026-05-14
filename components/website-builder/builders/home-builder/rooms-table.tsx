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
import type { Rooms } from "@/lib/website-builder/room-tables"
import getGuestInitials from "@/utils/guest-initials"

type RoomsTableProps = {
    rooms: Rooms[]
    onToggleVisibility: (id: string) => void
    onViewDetails?: (id: string) => void
    onEditDetails?: (id: string) => void
    onMoveToTrash?: (id: string) => void
}

export default function RoomsTable({
    rooms,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: RoomsTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Room Name
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Room Photo
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Facilities
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Price
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Room Link
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Visible On Site
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {rooms.map((room) => (
                    <TableRow key={room.id}>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            {room.roomName}
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <span className="line-clamp-2 block text-balance">
                                <div
                                    className="line-clamp-2 block text-balance"
                                    dangerouslySetInnerHTML={{ __html: room.facilities ?? "" }}
                                />
                            </span>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Avatar className="size-10 border-0 bg-primary-5 text-white after:border-0">
                                    {room.roomPhoto ? (
                                        <AvatarImage
                                            src={room.roomPhoto?.[0]}
                                            alt={`${room.roomName} photo`}
                                        />
                                    ) : null}
                                    <AvatarFallback className="bg-primary-5 text-sm font-medium text-white">
                                        {getGuestInitials(room.roomName)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={room.visibleOnSite}
                                    onCheckedChange={() => onToggleVisibility(room.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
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
                ))}
            </TableBody>
        </Table>
    )
}
