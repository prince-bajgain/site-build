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
import type { Gallery } from "@/lib/website-builder/gallery-value";

type GalleryTableProps = {
  values: Gallery[];
  onToggleVisibility: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};

export default function GalleryTable({
  values,
  onViewDetails,
  onEditDetails,
  onMoveToTrash,
}: GalleryTableProps) {
  return (
    <Table className="table-fixed">
      <TableHeader className="bg-muted/30">
        <TableRow>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Gallery
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {values.map((value) => (
          <TableRow key={value.id}>
            <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
              {value.gallery_name}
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
                    label: "Edit Values",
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
