"use client"

import { Eye, Pencil, Trash2 } from "lucide-react"

import TableActionDropdown from "@/components/common/table-action-dropdown"
import { Switch } from "@/components/ui/switch"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import type { Benefits } from "@/lib/website-builder/benefits"

type benefitsTableProps = {
    benefits: Benefits[]
    onToggleVisibility: (id: string) => void
    onViewDetails?: (id: string) => void
    onEditDetails?: (id: string) => void
    onMoveToTrash?: (id: string) => void
}

export default function BenefitsTable({
    benefits,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: benefitsTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Title
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Description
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
                {benefits.map((benefit) => (
                    <TableRow key={benefit.id}>
                        <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
                            {benefit.title}
                        </TableCell>
                        <TableCell className="px-2 py-4 text-sm font-medium text-foreground">
                            <div
                                className="max-w-100 wrap-break-word whitespace-normal line-clamp-2"
                                dangerouslySetInnerHTML={{ __html: benefit.description }}
                            />
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={benefit.visibleOnSite}
                                    onCheckedChange={() => onToggleVisibility(benefit.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <TableActionDropdown
                                items={[
                                    {
                                        label: "View Details",
                                        icon: Eye,
                                        onSelect: () => onViewDetails?.(benefit.id),
                                    },
                                    {
                                        label: "Edit Details",
                                        icon: Pencil,
                                        onSelect: () => onEditDetails?.(benefit.id),
                                    },
                                    {
                                        label: "Move to Trash",
                                        icon: Trash2,
                                        destructive: true,
                                        onSelect: () => onMoveToTrash?.(benefit.id),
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
