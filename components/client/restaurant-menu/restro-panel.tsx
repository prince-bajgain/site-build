"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Pagination from "@/components/common/pagination"
import TableActionDropdown from "@/components/common/table-action-dropdown"
import type { MenuRow } from "@/lib/client/restro/restro.data"
import { cn } from "@/lib/utils"
import { Eye, Pencil, Trash2 } from "lucide-react"
import { useRestaurantMenuItems } from "@/hooks/client/website-builder/use-restaurant-menu-items"

type MenuPanelProps = {
  rows: MenuRow[]
  categories?: string[]
  onAddCategory?: () => void
  onAddDish?: () => void
  onViewDetails?: (id: string) => void
  onEditDetails?: (id: string) => void
  onDeleteDetails?: (id: string) => void
}

export function MenuPanel({
  rows,
  onAddCategory,
  onAddDish,
  onViewDetails,
  onEditDetails,
  onDeleteDetails,
}: MenuPanelProps) {
  const [activeTab, setActiveTab] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [vegOnly, setVegOnly] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const { items, categories,toggleItemVisibility} = useRestaurantMenuItems(true)
  
  const tabs = useMemo(() => ["All", ...categories.map((category) => category.name)], [categories])


  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return rows.filter((row) => {
      const matchesCategory = activeTab === "All" || row.category === activeTab
      const matchesSearch = !query || row.dishName.toLowerCase().includes(query)
      const matchesVeg = !vegOnly || row.types.toLowerCase() === "veg"

      return matchesCategory && matchesSearch && matchesVeg
    })
  }, [activeTab, rows, searchQuery, vegOnly])

  const counts = useMemo(
    () =>
      tabs.reduce<Record<string, number>>((acc, tab) => {
        acc[tab] = rows.filter((row) => (tab === "All" ? true : row.category === tab)).length
        return acc
      }, {}),
    [rows, tabs]
  )

  useEffect(() => {
    setCurrentPage(1)
  }, [activeTab, searchQuery, vegOnly])

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * 10
    return filteredRows.slice(start, start + 10)
  }, [currentPage, filteredRows])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / 10))

  const handleToggleVisibility = async (idStr: string) => {
    const id = parseInt(idStr)
    const item = items.find((i) => i.id === id)
    if (item) {
        try {
            await toggleItemVisibility(id, !item.is_visible)
        } catch (error) {
            console.error("Failed to toggle visibility:", error)
        }
    }
  }

  return (
    <Card className="flex flex-col gap-0 rounded-sm border-none bg-white shadow-sm ring-1 ring-neutral-4 overflow-hidden">
      <CardHeader className="p-6 pb-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-lg font-medium text-neutral-8">Menu</CardTitle>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-5" />
              <Input
                placeholder="Search Dish"
                className="h-10 rounded-none border-neutral-4 bg-neutral-1 pl-9 text-sm"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>
            <Button
              variant="outline"
              className="h-10 rounded-md border-neutral-4 bg-neutral-2 px-4 text-sm font-medium text-neutral-8 hover:bg-neutral-3"
              onClick={onAddCategory}
            >
              <Plus className="mr-2 size-4" />
              Add New Category
            </Button>
            <Button
              className="h-10 rounded-md bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7"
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
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-none transition-all",
                  activeTab === tab
                    ? "bg-white text-neutral-10"
                    : "text-neutral-6 hover:text-neutral-8"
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
            <span className="text-sm font-medium text-neutral-8">Veg</span>
            <Switch checked={vegOnly} onCheckedChange={setVegOnly} className="data-[state=checked]:bg-primary-6" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-neutral-4 hover:bg-transparent">
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">Dish Name</TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">Price</TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">Types</TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">Available</TableHead>
              <TableHead className="px-6 py-4 text-sm font-medium text-neutral-6">Category</TableHead>
              <TableHead className="px-6 py-4 text-right text-sm font-medium text-neutral-6">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedRows.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-neutral-4 hover:bg-neutral-2/50 transition-colors"
              >
                <TableCell className="px-6 py-4 text-sm font-medium text-neutral-9">{row.dishName}</TableCell>
                <TableCell className="px-6 py-4 text-sm text-neutral-7">{row.price}</TableCell>
                <TableCell className="px-6 py-4">
                  <Badge className="bg-success-3 text-success-9 hover:bg-success-3 border-none px-3 py-1 rounded-md text-xs font-medium">
                    {row.types}
                  </Badge>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Switch
                    checked={row.available}
                    onCheckedChange={() => handleToggleVisibility(row.id)}
                    className="data-[state=checked]:bg-primary-6"
                  />
                </TableCell>
                <TableCell className="px-6 py-4 text-sm text-neutral-7">{row.category || "—"}</TableCell>
                <TableCell className="px-6 py-4 text-right">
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
                        label: "Delete Dish",
                        icon: Trash2,
                        destructive: true,
                        onSelect: () => onDeleteDetails?.(row.id),
                      },
                    ]}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <div className="flex items-center justify-center p-6 border-t border-neutral-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </Card>
  )
}

