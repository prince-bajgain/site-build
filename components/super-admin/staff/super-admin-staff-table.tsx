"use client"

import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Staff } from "@/schema/super-admin/staff.schema"
import { useState } from "react"
import Pagination from "@/components/common/pagination"
import { RoleBadge } from "../super-admin-status-badge"
import { ConfirmDeleteDialog } from "../super-admin-delete"

interface Props {
    staff: Staff[]
    isLoading?: boolean
    togglePermission?: (id: number) => void
    deleteStaff: (id: number) => void
}

export function StaffTable({ staff, isLoading, togglePermission, deleteStaff }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [staffToDelete, setStaffToDelete] = useState<Staff | null>(null)

    const totalPages = Math.ceil(staff.length / itemsPerPage)

    const paginatedStaff = staff.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div>
            <div className="max-w-[1440px] rounded-sm bg-white shadow-sm overflow-hidden">
                <div >
                    <Table className="w-full">
                        <TableHeader className="bg-[#FAFAFA]">
                            <TableRow>
                                <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">User Name</TableHead>
                                <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">Email</TableHead>
                                <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">Role</TableHead>
                                <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">Permissions</TableHead>
                                <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">Actions</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-10">
                                        Loading...
                                    </TableCell>
                                </TableRow>
                            ) : paginatedStaff.length > 0 ? (
                                paginatedStaff.map((member) => (
                                    <TableRow
                                        key={member.id}
                                        className="h-6 border-b-0"
                                    >
                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            {member.user?.full_name}
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            {member.user?.email}
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            <RoleBadge status={member.role} />
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            <Switch
                                                checked={member.user?.is_active}
                                                onCheckedChange={() => togglePermission?.(member.id)}
                                            />
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                size="sm"
                                                onClick={() => {
                                                    setStaffToDelete(member)
                                                    setDeleteModalOpen(true)
                                                }}
                                                className="bg-danger-8 hover:bg-danger-9 text-white "
                                            >
                                                <Trash2 className="size-3.5" />
                                                Delete
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-10">
                                        No staff found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination */}
                <div className="py-4 border-t border-gray-200 flex justify-center items-center">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            <ConfirmDeleteDialog
                open={deleteModalOpen}
                itemName={staffToDelete?.user?.full_name || "this user"}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={() => {
                    if (staffToDelete) {
                        deleteStaff(staffToDelete.id)
                    }
                }}
            />
        </div>
    )
}
