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
import type { Members } from "@/lib/website-builder/leadership";
import getGuestInitials from "@/utils/guest-initials"

type LeadershipTableProps = {
  values: Members[];
  onToggleVisibility: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};
export default function LeadershipTable({
    values,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: LeadershipTableProps) {
    return (
        <Table className="table-fixed">
            <TableHeader className="bg-muted/30">
                <TableRow>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Name
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                        Position
                    </TableHead>
                    <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
                       Photo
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
                            {member.Name}
                        </TableCell>
                        <TableCell className="px-4 py-4 text-left text-sm font-medium text-foreground">
                            <span className="line-clamp-2 block text-balance">
                                {member.position}
                            </span>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Avatar className="size-10 border-0 bg-primary-5 text-white after:border-0">
                                    {member.Photo ? (
                                        <AvatarImage src={member.Photo} alt={member.Name} />
                                    ) : null}
                                    <AvatarFallback className="bg-primary-5 text-sm font-medium text-white">
                                        {getGuestInitials(member.Name)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </TableCell>
                        <TableCell className="px-2 py-4 text-center">
                            <div className="flex justify-center">
                                <Switch
                                    className="scale-110"
                                    checked={member.visibleOnSite}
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
