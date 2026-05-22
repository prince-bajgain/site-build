"use client";

import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
        <Table>
            <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-neutral-4">
                    <TableHead className="h-12 px-6 text-left text-sm font-medium text-muted-foreground">
                        User Name
                    </TableHead>
                    <TableHead className="h-12 px-6 text-left text-sm font-medium text-muted-foreground">
                        Email Address
                    </TableHead>
                    <TableHead className="h-12 px-6 text-left text-sm font-medium text-muted-foreground">
                        Role
                    </TableHead>
                    <TableHead className="h-12 px-6 text-left text-sm font-medium text-muted-foreground">
                        Permissions
                    </TableHead>
                    <TableHead className="h-12 px-6 text-left text-sm font-medium text-muted-foreground">
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {values.map((member) => (
                    <TableRow key={member.id} className="hover:bg-neutral-2/50 border-b border-neutral-4 last:border-0">
                        <TableCell className="px-6 py-4 text-sm font-medium text-neutral-9">
                            {member.Name}
                        </TableCell>
                        <TableCell className="px-6 py-4 text-sm text-neutral-7">
                            {member.email}
                        </TableCell>
                        <TableCell className="px-6 py-4">
                            <Badge className="bg-primary-1 text-primary-6 hover:bg-primary-1 border-none px-3 py-1 rounded-md text-xs font-medium">
                                {member.role}
                            </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                            <Switch
                                checked={member.permissions}
                                onCheckedChange={() => onToggleVisibility(member.id)}
                                className="data-[state=checked]:bg-primary-6"
                            />
                        </TableCell>
                        <TableCell className="px-6 py-4">
                            <button
                                onClick={() => onMoveToTrash?.(member.id)}
                                className="inline-flex items-center gap-2 rounded-md bg-danger-8 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-danger-9 cursor-pointer"
                            >
                                <Trash2 className="size-4" />
                                Delete
                            </button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
