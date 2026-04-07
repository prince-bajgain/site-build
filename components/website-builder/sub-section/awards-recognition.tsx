"use client"

import { useMemo, useState } from "react"
import { Eye, MoreVertical, Pencil, Trash2 } from "lucide-react"

import Pagination from "@/components/common/pagination"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { INITIAL_AWARDS } from "@/constants/website-builder/awards"

function AwardsTableHeader() {
    return (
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
    )
}

function AwardsActionMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label="Open actions"
                    className="mx-auto rounded-sm p-1 text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
                >
                    <MoreVertical className="size-4" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 min-w-56 rounded-sm">
                <DropdownMenuItem className="rounded-sm">
                    <Eye className="size-4" />
                    View Details
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-sm">
                    <Pencil className="size-4" />
                    Edit Details
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" className="rounded-sm">
                    <Trash2 className="size-4" />
                    Move to Trash
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

function AwardsTableRow({
    award,
    onToggleVisibility,
}: {
    award: (typeof INITIAL_AWARDS)[number]
    onToggleVisibility: (id: string) => void
}) {
    return (
        <TableRow>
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
                <AwardsActionMenu />
            </TableCell>
        </TableRow>
    )
}

export default function AwardsRecognitionSection() {
    const [currentPage, setCurrentPage] = useState(1)
    const [awards, setAwards] = useState(INITIAL_AWARDS)
    const itemsPerPage = 5

    const totalPages = Math.max(1, Math.ceil(awards.length / itemsPerPage))

    const paginatedAwards = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage
        return awards.slice(start, start + itemsPerPage)
    }, [awards, currentPage])

    const toggleVisibility = (id: string) => {
        setAwards((prev) =>
            prev.map((award) =>
                award.id === id
                    ? { ...award, visibleOnSite: !award.visibleOnSite }
                    : award
            )
        )
    }

    return (
        <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
            <Table className="table-fixed">
                <AwardsTableHeader />

                <TableBody>
                    {paginatedAwards.map((award) => (
                        <AwardsTableRow
                            key={award.id}
                            award={award}
                            onToggleVisibility={toggleVisibility}
                        />
                    ))}
                </TableBody>
            </Table>

            <div className="flex items-center justify-center border-t border-border py-3">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    )
}