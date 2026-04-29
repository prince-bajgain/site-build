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
import { Facility } from "@/lib/website-builder/facility-value";

type FacilityTableProps = {
  values: Facility[];
  onToggleVisibility: (id: string) => void;
  onViewDetails?: (id: string) => void;
  onEditDetails?: (id: string) => void;
  onMoveToTrash?: (id: string) => void;
};

export default function FacilityTable({
  values,
  onToggleVisibility,
  onViewDetails,
  onEditDetails,
  onMoveToTrash,
}: FacilityTableProps) {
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
            Types
          </TableHead>
          <TableHead className="h-11 px-2 text-center text-sm font-medium text-muted-foreground">
            Available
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
              {value.dish_name}
            </TableCell>
            <TableCell className="px-2 py-4 text-center text-sm font-medium text-foreground">
              {value.price}
            </TableCell>
            <TableCell className="px-2 py-4 text-center">
              <div className="flex flex-wrap gap-1 justify-center">
                {value.types.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </TableCell>
            <TableCell className="px-2 py-4 text-center">
              <div className="flex justify-center">
                <Switch 
                  className="scale-110"
                  checked={value.available}
                  onCheckedChange={() => onToggleVisibility(value.id)}
                />
              </div>
            </TableCell>
            <TableCell className="px-2 py-4 text-center">
              <TableActionDropdown
                items={[
                  {
                    label: "View Dish",
                    icon: Eye,
                    onSelect: () => onViewDetails?.(value.id),
                  },
                  {
                    label: "Edit Dish",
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
