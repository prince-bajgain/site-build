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
import type { Testimonial } from "@/lib/website-builder/testimonial"
import getGuestInitials from "@/utils/guest-initials"

type TestimonialsTableProps = {
    testimonials: Testimonial[]
    onToggleVisibility: (id: string) => void
    onViewDetails?: (id: string) => void
    onEditDetails?: (id: string) => void
    onMoveToTrash?: (id: string) => void
}

export default function TestimonialsTable({
    testimonials,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: TestimonialsTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Guest Name
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Testimonial
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Guest Photo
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
                {testimonials.map((testimonial) => (
                    <TableRow key={testimonial.id}>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            {testimonial.guestName}
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <span className="line-clamp-2 block text-balance">
                                <div
                                    className="line-clamp-2 block text-balance"
                                    dangerouslySetInnerHTML={{ __html: testimonial.testimonial ?? "" }}
                                />
                            </span>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Avatar className="size-10 border-0 bg-primary-5 text-white after:border-0">
                                    {testimonial.guestPhoto ? (
                                        <AvatarImage
                                            src={testimonial.guestPhoto}
                                            alt={`${testimonial.guestName} photo`}
                                        />
                                    ) : null}
                                    <AvatarFallback className="bg-primary-5 text-sm font-medium text-white">
                                        {getGuestInitials(testimonial.guestName)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={testimonial.visibleOnSite}
                                    onCheckedChange={() => onToggleVisibility(testimonial.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <TableActionDropdown
                                items={[
                                    {
                                        label: "View Details",
                                        icon: Eye,
                                        onSelect: () => onViewDetails?.(testimonial.id),
                                    },
                                    {
                                        label: "Edit Details",
                                        icon: Pencil,
                                        onSelect: () => onEditDetails?.(testimonial.id),
                                    },
                                    {
                                        label: "Move to Trash",
                                        icon: Trash2,
                                        destructive: true,
                                        onSelect: () => onMoveToTrash?.(testimonial.id),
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
