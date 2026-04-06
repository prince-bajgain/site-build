"use client"

import { SetStateAction, useState } from "react"
import { ChevronLeft, ChevronRight, Download, MoreHorizontal, Search, Bell, Calendar } from "lucide-react"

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
import Pagination from "@/components/common/pagination"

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
        <div className="flex flex-wrap items-center justify-between gap-6 px-1 py-3 mb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Clients</h1>
          </div>

          {/* Search */}
          <div className="relative w-full max-w-sm flex-1">
            <Input
              placeholder="Search Client by Client ID or Name"
              className="pl-3 bg-gray-50 border-none focus-visible:ring-1 rounded-none"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          {/* Right controls */}
          <div className="flex flex-wrap items-center gap-4">

            {/* Category select */}
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Category:</span>
              <Select
                value={selectedCategory}
                onValueChange={(val: string) => {
                  setSelectedCategory(val)
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="h-10 gap-2 rounded-none border-gray-200 text-sm font-medium w-[140px]">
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

            <div className="flex items-center gap-2">

              <Select defaultValue="today">
                <SelectTrigger className="h-10 gap-2 rounded-none border-gray-200 text-sm font-medium w-[140px]">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4" />
                    <SelectValue />
                  </div>
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>

              {/* Export */}
              <Button className="h-10 gap-2 bg-[#18349B] hover:bg-[#18349B] text-sm font-semibold rounded-none">
                <Download className="size-4" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* ── Table ── */}
        <div className="border bg-white shadow-sm overflow-hidden">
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
                    <TableCell className="font-medium text-[#101828] text-sm">{client.id}</TableCell>
                    <TableCell className="text-sm text-[#101828]">{client.name}</TableCell>
                    <TableCell className="text-sm text-[#101828]">{client.plan}</TableCell>
                    <TableCell className="text-sm text-[#101828]">{client.purchaseDate}</TableCell>
                    <TableCell className="text-sm text-[#101828]">{client.expiryDate}</TableCell>
                    <TableCell className="text-sm font-medium text-[#101828] text-right">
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
      

        {/* ── Pagination ── */}
        <div className=" h-15 mt-1 pt-2 border-t border-gray-200 flex flex-wrap items-center justify-center gap-3 px-1">
          {/* <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-gray-800">{rangeStart}</span>
            {" "}to{" "}
            <span className="font-medium text-gray-800">{rangeEnd}</span>
            {" "}of{" "}
            <span className="font-medium text-gray-800">{filteredClients.length}</span>
            {" "}results
          </p> */}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>

        </div>

      </div>
    </div>
  )
}