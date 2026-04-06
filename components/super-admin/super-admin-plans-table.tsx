"use client"

import { useState } from "react"
import { Plan } from "@/schema/super-admin/plan.schema"
import { FeaturesCell } from "./super-admin-feature-cell"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import Pagination from "../common/pagination"

interface Props {
    plans: Plan[]
    toggleVisibility: (id: string) => void
}

export function PlansTable({ plans, toggleVisibility }: Props) {

    // ✅ Move inside component
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    const totalPages = Math.ceil(plans.length / itemsPerPage)

    const paginatedPlans = plans.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="border bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="bg-white border-b border-gray-100">
                        <TableHead>Plan</TableHead>
                        <TableHead>Features</TableHead>
                        <TableHead>Yearly Price</TableHead>
                        <TableHead>Clients</TableHead>
                        <TableHead>Visible</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {paginatedPlans.map((plan) => ( 
                        <TableRow key={plan.id}>
                            <TableCell className="font-medium text-[#101828] text-sm">
                                {plan.name}
                            </TableCell>

                            <TableCell className="font-medium text-[#101828] text-sm">
                                <FeaturesCell features={plan.features} />
                            </TableCell>

                            <TableCell className="font-medium text-[#101828] text-sm">
                                Rs {plan.yearlyPrice}/yr
                            </TableCell>

                            <TableCell className="font-medium text-[#101828] text-sm">
                                {plan.clients}
                            </TableCell>

                            <TableCell>
                                <Switch
                                    checked={plan.visibleOnSite ?? false}
                                    onCheckedChange={() => toggleVisibility(plan.id)}
                                />
                            </TableCell>

                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="size-4" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View</DropdownMenuItem>
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <div className="h-15 mt-1 pt-2 border-t border-gray-200 flex items-center justify-center">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    )
}