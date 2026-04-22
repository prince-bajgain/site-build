"use client";

import { Database, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import Pagination from "@/components/common/pagination";
import { RoleBadge } from "../super-admin-status-badge";
import { ConfirmDeleteDialog } from "../super-admin-delete";
import { Staff } from "@/schema/super-admin/staff.schema";

interface Props {
    staff: Staff[];
    deleteStaff: (id: number) => void;
}

export function StaffTable({ staff, deleteStaff }: Props) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [staffToDelete, setStaffToDelete] = useState<Staff | null>(null);

    const safeStaff = Array.isArray(staff) ? staff : [];

    const totalPages = Math.ceil(safeStaff.length / itemsPerPage);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(1);
        }
    }, [safeStaff, totalPages, currentPage]);

    const paginatedStaff = safeStaff.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div>
            <div className="max-w-[1440px] rounded-sm bg-white shadow-sm overflow-hidden">

                <Table className="w-full">
                    <TableHeader className="bg-[#FAFAFA]">
                        <TableRow>
                            <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">
                                User Name
                            </TableHead>
                            <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">
                                Email
                            </TableHead>
                            <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">
                                Role
                            </TableHead>
                            <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">
                                Status
                            </TableHead>
                            <TableHead className="py-3 px-5 text-xs font-semibold text-[#535862]">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {paginatedStaff.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="py-10">
                                    <div className="flex flex-col items-center justify-center text-center">
                                        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-4">
                                            <Database className="w-6 h-6 text-gray-400" />
                                        </div>

                                        <h3 className="text-sm font-semibold text-gray-900">
                                            No Staff Available
                                        </h3>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            paginatedStaff.map((member) => (
                                <TableRow key={member.id}>
                                    <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                        {member.user?.full_name || "-"}
                                    </TableCell>

                                    <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                        {member.user?.email || "-"}
                                    </TableCell>

                                    <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                        <RoleBadge status={member.role} />
                                    </TableCell>

                                    <TableCell className="py-3 px-5 text-sm font-medium text-[#101828]">
                                        <Switch checked={member.user?.is_active ?? false} />
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            size="sm"
                                            onClick={() => {
                                                setStaffToDelete(member);
                                                setDeleteModalOpen(true);
                                            }}
                                            className="bg-danger-8 hover:bg-danger-9 text-white cursor-pointer"
                                        >
                                            <Trash2 className="size-3.5" />
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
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

            <ConfirmDeleteDialog
                open={deleteModalOpen}
                itemName={staffToDelete?.user.full_name || "this user"}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={() => {
                    if (staffToDelete) {
                        deleteStaff(staffToDelete.id);
                        setDeleteModalOpen(false);
                    }
                }}
            />
        </div>
    );
}