"use client";
import { Eye, Pencil, Trash2 } from "lucide-react";
import TableActionDropdown from "@/components/common/table-action-dropdown";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Value } from "@/lib/website-builder/values";
type ValuesTableProps = {
  values: Value[];
  onToggleVisibility: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};
export default function ValuesTable({
  values,
  onToggleVisibility,
  onViewDetails,
  onEditDetails,
  onMoveToTrash,
}: ValuesTableProps) {
  return (
    <Table className="table-fixed">
      <TableHeader className="bg-muted/30">
        <TableRow>
          <TableHead className="h-11 w-[20%] px-2 text-center text-sm font-medium text-muted-foreground">
            Title
          </TableHead>
          <TableHead className="h-11 w-[45%] px-2 text-center text-sm font-medium text-muted-foreground">
            Description
          </TableHead>
          <TableHead className="h-11 w-[20%] px-2 text-center text-sm font-medium text-muted-foreground">
            Visible On Site
          </TableHead>
          <TableHead className="h-11 w-[15%] px-2 text-center text-sm font-medium text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {values.map((value) => (
          <TableRow key={value.id}>
            <TableCell className="break-words px-2 py-4 text-center text-sm font-medium text-foreground">
              {value.title}
            </TableCell>
            <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
              <div
                className="line-clamp-3 overflow-hidden break-words [&_*]:inline"
                title={value.description.replace(/<[^>]*>/g, "")}
                dangerouslySetInnerHTML={{ __html: value.description }}
              />
            </TableCell>
            <TableCell className="px-2 py-4 text-center">
              <div className="flex justify-center">
                <Switch
                  className="scale-110"
                  checked={value.visibleOnSite}
                  onCheckedChange={() => onToggleVisibility(value.id)}
                />
              </div>
            </TableCell>
            <TableCell className="px-2 py-4 text-center">
              <TableActionDropdown
                items={[
                  {
                    label: "View Details",
                    icon: Eye,
                    onSelect: () => onViewDetails?.(value.id),
                  },
                  {
                    label: "Edit Details",
                    icon: Pencil,
                    onSelect: () => onEditDetails?.(value.id),
                  },
                  {
                    label: "Move to Trash",
                    icon: Trash2,
                    destructive: true,
                    onSelect: () => onMoveToTrash?.(value.id),
                  },
                ]}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}