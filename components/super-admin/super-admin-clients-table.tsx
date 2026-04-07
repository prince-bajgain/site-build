"use client"

import { useState } from "react"
import {
  Download,
  MoreHorizontal,
  Search,
  Calendar,
} from "lucide-react"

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
import { toast } from "sonner"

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

const handleExport = () => {
  if (filteredClients.length === 0) {
    toast.error("No clients to export")
    return
  }

  const headers = [
    "Client ID",
    "Client Name",
    "Plan",
    "Purchase Date",
    "Expiry Date",
    "Amount",
    "Status",
  ]

  const rows = filteredClients.map((client) => [
    client.id,
    client.name,
    client.plan,
    client.purchaseDate,
    client.expiryDate,
    client.amount,
    client.status,
  ])

  const csvContent =
    [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.setAttribute("download", "clients.csv")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  toast.success("Clients exported successfully")
}

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-[1440px] rounded-none mx-auto bg-white border border-gray-200 shadow-sm">

        {/* ── Header ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-b border-gray-200">

          {/* Title */}
          <h1 className="text-lg font-semibold text-[#101828]">
            Clients
          </h1>

          {/* Search */}
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
            <Input
              placeholder="Search Client by Client ID or Name"
              className="pl-10 bg-white border border-gray-200 rounded-sm h-9 text-sm"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">

            {/* Category */}
            <Select
              value={selectedCategory}
              onValueChange={(val: string) => {
                setSelectedCategory(val)
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="h-9 border border-gray-200 rounded-sm text-sm w-[180px] px-3">
                <SelectValue placeholder="Category" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="All">All Templates</SelectItem>
                <SelectItem value="Starter">Starter</SelectItem>
                <SelectItem value="Pro">Pro</SelectItem>
                <SelectItem value="Enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>

            {/* Date */}
            <Select defaultValue="today">
              <SelectTrigger className="h-9 flex items-center gap-2 border border-gray-200 rounded-sm text-sm px- w-[130px]">
                <Calendar className="size-4 text-gray-500" />
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="yesterday">Yesterday</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>

            {/* Export */}
            <Button
              onClick={handleExport}
              className="h-9 px-4 bg-[#18349B] hover:bg-[#122a7a] text-white text-sm rounded-sm"
            >
              <Download className="size-4 mr-1" />
              Export
            </Button>
          </div>
        </div>

        {/* ── Table Section ── */}
        <div className="p-4">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Client ID</TableHead>
                <TableHead>Client Name</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Purchase Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedClients.length > 0 ? (
                paginatedClients.map((client) => (
                  <TableRow key={client.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{client.id}</TableCell>
                    <TableCell>{client.name}</TableCell>
                    <TableCell>{client.plan}</TableCell>
                    <TableCell>{client.purchaseDate}</TableCell>
                    <TableCell>{client.expiryDate}</TableCell>
                    <TableCell className="text-right font-medium">
                      Rs {client.amount.toLocaleString()}
                    </TableCell>

                    <TableCell className="text-center">
                      <StatusBadge status={client.status} />
                    </TableCell>

                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 text-muted-foreground hover:text-gray-800"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            Edit Client
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 focus:bg-red-50">
                            Suspend Account
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-24 text-center text-sm text-muted-foreground"
                  >
                    No clients found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="mt-4 pt-3 border-t border-gray-200 flex justify-center">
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