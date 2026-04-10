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
import { StaffMember } from "@/schema/super-admin/staff.schema"
import { useState } from "react"
import Pagination from "@/components/common/pagination"
import { RoleBadge } from "../super-admin-status-badge"
import { ConfirmDeleteDialog } from "../super-admin-delete"

interface Props {
    staff: StaffMember[]
    togglePermission: (id: string) => void
    deleteStaff: (id: string) => void
}

export function StaffTable({ staff, togglePermission, deleteStaff }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [staffToDelete, setStaffToDelete] = useState<StaffMember | null>(null)

    const totalPages = Math.ceil(staff.length / itemsPerPage)

    const paginatedStaff = staff.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="min-h-screen ">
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
                            {paginatedStaff.length > 0 ? (
                                paginatedStaff.map((member) => (
                                    <TableRow
                                        key={member.id}
                                        className="h-6 border-b-0"
                                    >
                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            {member.userName}
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            {member.email}
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            <RoleBadge status={member.role} />
                                        </TableCell>

                                        <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                            <Switch
                                                checked={member.permissions}
                                                onCheckedChange={() => togglePermission(member.id)}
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
                                    <TableCell colSpan={5} className="text-center">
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
                itemName={staffToDelete?.userName || "this user"}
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
