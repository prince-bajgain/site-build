"use client"

import { useState } from "react"
import { Plan } from "@/schema/super-admin/plan.schema"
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
import { FeaturesCell } from "./super-admin-feature-cell"
import Pagination from "@/components/common/pagination"


interface Props {
    plans: Plan[]
    toggleVisibility: (id: string) => void
}

export function PlansTable({ plans, toggleVisibility }: Props) {

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    const totalPages = Math.ceil(plans.length / itemsPerPage)

    const paginatedPlans = plans.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="max-w-[1440px] rounded-none mx-auto bg-white border border-gray-200 shadow-sm">
            <div className="p-4">
                <Table className="w-full">
                    <TableHeader className="bg-gray-50 ">
                        <TableRow>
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
                            <TableRow key={plan.id} className="h-6">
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

                {/* Pagination */}
                <div className="py-4 border-t border-gray-200 flex justify-center items-center">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </div>
    )
}