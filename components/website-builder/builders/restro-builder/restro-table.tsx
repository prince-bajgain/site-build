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
import type { MenuRow } from "@/lib/client/restro/restro.data";

type MenuTableProps = {
  rows: MenuRow[];
  onToggleVisibility?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};

export default function MenuTable({
  rows,
  onToggleVisibility,
  onViewDetails,
  onEditDetails,
  onMoveToTrash,
}: MenuTableProps) {
  return (
    <Table className="table-fixed">
      <TableHeader className="bg-muted/30">
        <TableRow>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Dish Name
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Price
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Type
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Category
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Available
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody className="bg-white">
        {rows.map((row) => (
          <TableRow key={row.id} className="border-b border-border">
            <TableCell className="px-2 py-5 text-center text-sm font-medium text-foreground">
              {row.dishName}
            </TableCell>
            <TableCell className="px-2 py-5 text-center text-sm font-medium text-foreground">
              {row.price}
            </TableCell>
            <TableCell className="px-2 py-5 text-center">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                {row.types}
              </span>
            </TableCell>
            <TableCell className="px-2 py-5 text-center text-sm font-medium text-foreground">
              {row.category || "—"}
            </TableCell>
            <TableCell className="px-2 py-5 text-center">
              <div className="flex justify-center">
                <Switch 
                  className="scale-110"
                  checked={row.available}
                  onCheckedChange={() => onToggleVisibility?.(row.id)}
                />
              </div>
            </TableCell>
            <TableCell className="px-2 py-5 text-center">
              <TableActionDropdown
                items={[
                  {
                    label: "View Dish",
                    icon: Eye,
                    onSelect: () => onViewDetails?.(row.id),
                  },
                  {
                    label: "Edit Dish",
                    icon: Pencil,
                    onSelect: () => onEditDetails?.(row.id),
                  },
                  {
                    label: "Move to Trash",
                    icon: Trash2,
                    destructive: true,
                    onSelect: () => onMoveToTrash?.(row.id),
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
