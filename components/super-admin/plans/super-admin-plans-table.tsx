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
import { ViewPlanDialog } from "./super-admin-view-plan"
import { EditPlanDialog } from "./super-admin-edit-plan"
import { ConfirmDeleteDialog } from "../super-admin-delete"


interface Props {
    plans: Plan[]
    toggleVisibility: (id: string) => void
    onEdit: (updated: Plan) => void
    onDelete: (id: string) => void
}

export function PlansTable({ plans, toggleVisibility, onEdit, onDelete }: Props) {

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    const [viewPlan, setViewPlan] = useState<Plan | null>(null)
    const [editPlan, setEditPlan] = useState<Plan | null>(null)
    const [deletePlan, setDeletePlan] = useState<Plan | null>(null)

    const totalPages = Math.ceil(plans.length / itemsPerPage)

    const paginatedPlans = plans.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="min-h-screen ">
        <div className="max-w-[1440px] mx-auto bg-white border border-gray-200 shadow-sm">
            <div>
                <Table className="w-full">
                    <TableHeader className="bg-[#FAFAFA]">
                        <TableRow>
                            <TableHead className="text-sm font-semibold text-[#535862]">Plan</TableHead>
                            <TableHead className="text-sm font-semibold text-[#535862]">Features</TableHead>
                            <TableHead className="text-sm font-semibold text-[#535862]">Yearly Price</TableHead>
                            <TableHead className="text-sm font-semibold text-[#535862]">Clients</TableHead>
                            <TableHead className="text-sm font-semibold text-[#535862]">Visible</TableHead>
                            <TableHead className="text-sm font-semibold text-[#535862] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {paginatedPlans.map((plan) => (
                            <TableRow key={plan.id} className="h-6">
                                <TableCell className="font-semibold text-[#101828] text-sm">
                                    {plan.name}
                                </TableCell>

                                <TableCell className="font-semibold text-[#101828] text-sm">
                                    <FeaturesCell features={plan.features} />
                                </TableCell>

                                <TableCell className="font-semibold text-[#101828] text-sm">
                                    Rs {plan.yearlyPrice}/yr
                                </TableCell>

                                <TableCell className="font-semibold text-[#101828] text-sm">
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
                                            <DropdownMenuItem onClick={() => setViewPlan(plan)}>
                                                View
                                            </DropdownMenuItem>

                                            <DropdownMenuItem onClick={() => setEditPlan(plan)}>
                                                Edit
                                            </DropdownMenuItem>

                                            <DropdownMenuItem 
                                                className="text-red-600"
                                                onClick={() => setDeletePlan(plan)}
                                            >
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                {/* ── Dialogs ── */}
                <ViewPlanDialog
                    open={!!viewPlan}
                    plan={viewPlan}
                    onClose={() => setViewPlan(null)}
                />

                <EditPlanDialog
                    open={!!editPlan}
                    plan={editPlan}
                    onClose={() => setEditPlan(null)}
                    onSave={(updated) => {
                        onEdit(updated)
                        setEditPlan(null)
                    }}
                />

                <ConfirmDeleteDialog
                    open={!!deletePlan}
                    itemName={deletePlan?.name || "this plan"}
                    onClose={() => setDeletePlan(null)}
                    onConfirm={() => {
                        if (deletePlan) {
                            onDelete(deletePlan.id)
                        }
                    }}
                />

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
        </div>

    )
}
