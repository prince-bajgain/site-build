"use client"

import { SetStateAction, useState } from "react"
import { ChevronLeft, ChevronRight, Download, MoreHorizontal, Search, Bell } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import StatusBadge from "@/components/super-admin/super-admin-status-badge"
import { clients as initialClients } from "@/lib/super-admin/client.data"

export default function SuperAdminClientsTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredClients = initialClients.filter((client) => {
    const matchesSearch =
      client.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "All" || client.plan === selectedCategory
    return matchesSearch && matchesCategory
  })

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage)
  const paginatedClients = filteredClients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  const rangeStart = filteredClients.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
  const rangeEnd = Math.min(currentPage * itemsPerPage, filteredClients.length)

  return (
    <div className="min-h-screen bg-gray-50/60">

      <div className="p-6 space-y-4">
        {/* ── Filter / action bar ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white px-5 py-3 shadow-sm">

          {/* Search */}
          <div className="relative w-full max-w-sm flex-1">
            <Input
              placeholder="Search Client by Client ID or Name"
              className="pl-9 bg-gray-50 border-none focus-visible:ring-1"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          {/* Right controls */}
          <div className="flex flex-wrap items-center gap-3">

            {/* Category select */}
            <div className="flex items-center gap-1.5 text-sm">
              <span className="text-muted-foreground gap-4">Category :</span>
              <Select
                value={selectedCategory}
                onValueChange={(val: SetStateAction<string>) => {
                  setSelectedCategory(val)
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="h-auto border-none p-0 shadow-none font-semibold text-gray-900 focus:ring-0 [&>svg]:ml-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Templates</SelectItem>
                  <SelectItem value="Starter">Starter</SelectItem>
                  <SelectItem value="Pro">Pro</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Today */}
            <Button variant="outline" size="sm" className="h-9 gap-2 border-gray-200 text-sm font-medium">
              <span className="size-2 rounded-full bg-blue-500" />
              Today
            </Button>

            {/* Export */}
            <Button size="sm" className="h-9 gap-2 bg-blue-600 hover:bg-blue-700 text-sm font-semibold">
              <Download className="size-4" />
              Export
            </Button>
          </div>
        </div>

        {/* ── Table ── */}
        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="font-semibold text-gray-600 text-xs">Client ID</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs">Client Name</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs">Plan</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs">Purchase Date</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs">Expiry Date</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs text-right">Amount</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs text-center">Status</TableHead>
                <TableHead className="font-semibold text-gray-600 text-xs text-center w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedClients.length > 0 ? (
                paginatedClients.map((client) => (
                  <TableRow key={client.id} className="hover:bg-gray-50/60 transition-colors">
                    <TableCell className="font-medium text-blue-600 text-sm">{client.id}</TableCell>
                    <TableCell className="text-sm text-gray-800">{client.name}</TableCell>
                    <TableCell className="text-sm text-gray-600">{client.plan}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{client.purchaseDate}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{client.expiryDate}</TableCell>
                    <TableCell className="text-sm font-medium text-gray-800 text-right">
                      Rs {client.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <StatusBadge status={client.status} />
                    </TableCell>
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-gray-800">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem className="text-sm cursor-pointer">View Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-sm cursor-pointer">Edit Client</DropdownMenuItem>
                          <DropdownMenuItem className="text-sm cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50">
                            Suspend Account
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                    No clients found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* ── Pagination ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-gray-800">{rangeStart}</span>
            {" "}to{" "}
            <span className="font-medium text-gray-800">{rangeEnd}</span>
            {" "}of{" "}
            <span className="font-medium text-gray-800">{filteredClients.length}</span>
            {" "}results
          </p>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="size-8 border-gray-200"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="size-4" />
            </Button>

            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={currentPage === i + 1 ? "default" : "outline"}
                size="icon"
                className={`size-8 text-sm font-medium ${currentPage === i + 1
                    ? "bg-blue-600 hover:bg-blue-700 border-blue-600 text-white"
                    : "border-gray-200 text-gray-600"
                  }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}

            <Button
              variant="outline"
              size="icon"
              className="size-8 border-gray-200"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

      </div>
    </div>
  )
}