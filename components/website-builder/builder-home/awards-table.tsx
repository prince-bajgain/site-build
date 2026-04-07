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
import type { Award } from "@/constants/website-builder/awards"

type AwardsTableProps = {
    awards: Award[]
    onToggleVisibility: (id: string) => void
    onViewDetails?: (id: string) => void
    onEditDetails?: (id: string) => void
    onMoveToTrash?: (id: string) => void
}

export default function AwardsTable({
    awards,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: AwardsTableProps) {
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
                {awards.map((award) => (
                    <TableRow key={award.id}>
                        <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
                            {award.title}
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
                            {award.description}
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={award.visibleOnSite}
                                    onCheckedChange={() => onToggleVisibility(award.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <TableActionDropdown
                                items={[
                                    {
                                        label: "View Details",
                                        icon: Eye,
                                        onSelect: () => onViewDetails?.(award.id),
                                    },
                                    {
                                        label: "Edit Details",
                                        icon: Pencil,
                                        onSelect: () => onEditDetails?.(award.id),
                                    },
                                    {
                                        label: "Move to Trash",
                                        icon: Trash2,
                                        destructive: true,
                                        onSelect: () => onMoveToTrash?.(award.id),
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
