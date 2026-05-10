"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import TableActionDropdown from "@/components/common/table-action-dropdown"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Staffs } from "@/lib/client/staff.data";

type StaffTableProps = {
  values: Staffs[];
  onToggleVisibility: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};
export default function StaffTable({
    values,
    onToggleVisibility,
    onMoveToTrash,
}: StaffTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Name
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                       Email Address
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Role
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Permissions
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {values.map((member) => (
                    <TableRow key={member.id}>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            {member.Name}
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <span className="line-clamp-2 block text-balance">
                                {member.email}
                            </span>
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <span className="line-clamp-2 block text-balance">
                                {member.role}
                            </span>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={member.permissions}
                                    onCheckedChange={() => onToggleVisibility(member.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <button
                                onClick={() => onMoveToTrash?.(member.id)}
                                className= "rounded-sm px-4 py-1.5 text-sm font-medium transition-all cursor-pointer">
                                Delete
                            </button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
