"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import TableActionDropdown from "@/components/common/table-action-dropdown"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Facility } from "@/schema/public/facilities";
import getGuestInitials from "@/utils/guest-initials"

type FacilitiesTableProps = {
  values: Facility[];
    onToggleVisibility: (id: number) => void;
    onViewDetails?: (id: number) => void;
    onEditDetails?: (id: number) => void;
    onMoveToTrash?: (id: number) => void;
};
export default function FacilitiesTable({
    values,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: FacilitiesTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                       Facility Name
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                       Facility Description
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                       Image
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Visible On Site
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
                            {member.name}
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <div
                                className="line-clamp-2 block text-balance"
                                dangerouslySetInnerHTML={{ __html: member.description ?? "" }}
                            />
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Avatar className="size-10 border-0 bg-primary-5 text-white after:border-0">
                                    <AvatarImage src={member.image} alt={member.name} />
                                    <AvatarFallback className="bg-primary-5 text-sm font-medium text-white">
                                        {getGuestInitials(member.name)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={member.is_visible}
                                    onCheckedChange={() => onToggleVisibility(member.id)}
                                />
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <TableActionDropdown
                                items={[
                                    {
                                        label: "View Details",
                                        icon: Eye,
                                        onSelect: () => onViewDetails?.(member.id),
                                    },
                                    {
                                        label: "Edit Details",
                                        icon: Pencil,
                                        onSelect: () => onEditDetails?.(member.id),
                                    },
                                    {
                                        label: "Move to Trash",
                                        icon: Trash2,
                                        destructive: true,
                                        onSelect: () => onMoveToTrash?.(member.id),
                                    },
                                ]}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
