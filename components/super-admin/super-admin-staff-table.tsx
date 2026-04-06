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
import { Badge } from "@/components/ui/badge"
import { StaffMember } from "@/schema/super-admin/staff.schema"
import Pagination from "../common/pagination"
import { useState } from "react"
import StatusBadge from "./super-admin-status-badge"

interface Props {
    staff: StaffMember[]
    togglePermission: (id: string) => void
    deleteStaff: (id: string) => void
}

export function StaffTable({ staff, togglePermission, deleteStaff }: Props) {
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    const totalPages = Math.ceil(staff.length / itemsPerPage)

    const paginatedStaff = staff.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="max-w-[1440px] rounded-none mx-auto bg-white border border-gray-200 shadow-sm">
            <div className="p-4">
                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                            <TableHead>User Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Permissions</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {paginatedStaff.length > 0 ? (
                            paginatedStaff.map((member) => (
                                <TableRow key={member.id} className="h-6">
                                    <TableCell className="font-medium text-[#101828] text-sm">
                                        {member.userName}
                                    </TableCell>

                                    <TableCell className="font-medium text-[#101828] text-sm">
                                        {member.email}
                                    </TableCell>

                                    <TableCell className="font-medium">
                                        <StatusBadge status={member.role} />
                                    </TableCell>

                                    <TableCell>
                                        <Switch
                                            checked={member.permissions}
                                            onCheckedChange={() => togglePermission(member.id)}
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            onClick={() => deleteStaff(member.id)}
                                            className="bg-red-600 text-white"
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
    )
}