"use client";

import { useState } from "react";
import { Search, Plus, MoreVertical, Pencil, Trash2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Pagination from "@/components/common/pagination";
import type { MenuRow } from "@/lib/client/restro/restro.data";
import { cn } from "@/lib/utils";

type MenuPanelProps = {
  rows: MenuRow[];
  categories: string[];
  onAddCategory: () => void;
  onAddDish: () => void;
  onViewDetails: (id: string) => void;
  onEditDetails: (id: string) => void;
  onDeleteDetails: (id: string) => void;
  onToggleVisibility?: (id: string) => void;
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
  vegFilter?: "all" | "veg" | "non-veg";
  onVegFilterChange?: (value: "all" | "veg" | "non-veg") => void;
};

export function MenuPanel({
  rows,
  categories = [],
  activeCategory = "All",
  onCategoryChange,
  vegFilter = "all",
  onVegFilterChange,
  onAddCategory,
  onAddDish,
  onViewDetails,
  onEditDetails,
  onDeleteDetails,
  onToggleVisibility,
}: MenuPanelProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = ["All", ...categories];

  const counts = tabs.reduce<Record<string, number>>((acc, tab) => {
    acc[tab] = rows.filter((r) => (tab === "All" ? true : (r.category || "") === tab)).length;
    return acc;
  }, {});

  const filteredRows = rows.filter(row => {
    const matchesSearch = row.dishName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || row.category === activeCategory;
    const matchesVeg = vegFilter === "all" || (vegFilter === "veg" && row.types === "veg") || (vegFilter === "non-veg" && row.types === "non-veg");
    return matchesSearch && matchesCategory && matchesVeg;
  });

  return (
    <Card className="flex flex-col gap-0 rounded-sm border-none bg-white shadow-sm ring-1 ring-neutral-4 overflow-hidden">
      <CardHeader className="p-6 pb-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-lg font-medium text-neutral-8">
            Menu
          </CardTitle>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-5" />
              <Input
                placeholder="Search Dish"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 rounded-none border-neutral-4 bg-neutral-1 pl-9 text-sm"
              />
            </div>
            <Button
              variant="outline"
              className="h-10 border-neutral-4 bg-neutral-2 px-4 text-sm font-medium text-neutral-8 hover:bg-neutral-3 rounded-md"
              onClick={onAddCategory}
            >
              <Plus className="mr-2 size-4" />
              Add New Category
            </Button>
            <Button
              className="h-10 bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7 rounded-md"
              onClick={onAddDish}
            >
              <Plus className="mr-2 size-4" />
              Add New Dish
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-10">
          <div className="flex items-center gap-1 p-1 bg-neutral-2 rounded-none">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onCategoryChange?.(tab)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-none transition-all",
                  activeCategory === tab
                    ? "bg-white text-neutral-10"
                    : "text-neutral-6 hover:text-neutral-8",
                )}
              >
                {tab}
                {counts[tab] > 0 && (
                  <span className="flex size-5 items-center justify-center rounded-none bg-primary-6 text-[10px] text-white">
                    {counts[tab]}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-5 px-3 py-2.5 rounded-sm bg-neutral-1 border border-neutral-4">
            <span className={cn("text-sm font-medium", vegFilter === "veg" ? "text-primary-7" : "text-neutral-8")}>Veg</span>
            <Switch 
              checked={vegFilter === "veg"}
              onCheckedChange={(checked) => onVegFilterChange?.(checked ? "veg" : "non-veg")}
              className="data-[state=checked]:bg-primary-6" 
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-neutral-4 hover:bg-transparent">
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">
                Dish Name
              </TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">
                Price
              </TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">
                Types
              </TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">
                Available
              </TableHead>
              <TableHead className="px-6 py-4 text-right text-sm font-medium text-neutral-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredRows.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-neutral-4 hover:bg-neutral-2/50 transition-colors"
              >
                <TableCell className="px-6 py-4 text-sm font-medium text-neutral-9">
                  {row.dishName}
                </TableCell>
                <TableCell className="px-6 py-4 text-sm text-neutral-7">
                  {row.price}
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Badge className="bg-success-3 text-success-9 hover:bg-success-3 border-none px-3 py-1 rounded-md text-xs font-medium">
                    {row.types}
                  </Badge>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Switch
                    checked={row.available}
                    onCheckedChange={() => onToggleVisibility?.(row.id)}
                    className="data-[state=checked]:bg-primary-6"
                  />
                </TableCell>
                <TableCell className="px-6 py-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-neutral-6"
                      >
                        <MoreVertical className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewDetails(row.id)}>
                        <Eye className="mr-2 size-4" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEditDetails(row.id)}>
                        <Pencil className="mr-2 size-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDeleteDetails(row.id)} className="text-destructive">
                        <Trash2 className="mr-2 size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <div className="flex items-center justify-center p-6 border-t border-neutral-4">
        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
        />
      </div>
    </Card>
  );
}
