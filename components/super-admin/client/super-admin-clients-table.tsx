"use client"

import { useState } from "react"
import { Download, MoreHorizontal, Search, Calendar } from "lucide-react"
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

import { StatusBadge } from "@/components/super-admin/super-admin-status-badge"
import Pagination from "@/components/common/pagination"
import { toast } from "sonner"
import { Client } from "@/schema/super-admin/client.schema"
import { ViewClientDialog } from "./super-admin-client-view"
import { EditClientDialog } from "./super-admin-cleint-edit"

interface Props {
  clients: Client[]
  onEdit: (updated: Client) => void
  onSuspend: (id: string) => void
}

export default function SuperAdminClientsTable({ clients, onEdit, onSuspend }: Props) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  // Dialog state
  const [viewClient, setViewClient] = useState<Client | null>(null)
  const [editClient, setEditClient] = useState<Client | null>(null)

  const itemsPerPage = 10

  const filteredClients = clients.filter((client) => {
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
    const headers = ["Client ID", "Client Name", "Plan", "Purchase Date", "Expiry Date", "Amount", "Status"]
    const rows = filteredClients.map((c) => [c.id, c.name, c.plan, c.purchaseDate, c.expiryDate, c.amount, c.status])
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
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
    <>
      <div className="min-h-screen ">
        <div className="max-w-[1440px] mx-auto bg-white border border-gray-200 shadow-sm">

          {/* ── Header ── */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-[#101828]">Clients</h1>

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
              <Input
                placeholder="Search Client by Client ID or Name"
                className="pl-10 bg-white border border-gray-200 h-9 text-sm rounded-none"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Select value={selectedCategory} onValueChange={(val) => { setSelectedCategory(val); setCurrentPage(1) }}>
                <SelectTrigger className="h-9 border border-gray-200 text-sm w-[200px] px-3 rounded-none">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Templates</SelectItem>
                  <SelectItem value="Starter">Starter</SelectItem>
                  <SelectItem value="Pro">Pro</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="today">
                <SelectTrigger className="h-9 flex items-center gap-2 border border-gray-200 text-sm px-3 w-[130px] rounded-none">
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

              <Button
                onClick={handleExport}
                className="h-9 px-4 bg-[#18349B] hover:bg-[#122a7a] text-white text-sm rounded-none"
              >
                <Download className="size-4 mr-1" />
                Export
              </Button>
            </div>
          </div>

          {/* ── Table ── */}
          <div>
            <Table>
              <TableHeader className="bg-[#FAFAFA]">
                <TableRow>
                  <TableHead className="text-xs font-semibold text-[#535862]">Client ID</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862]">Client Name</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862]">Plan</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862]">Purchase Date</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862]">Expiry Date</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862] text-right">Amount</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862] text-center">Status</TableHead>
                  <TableHead className="text-xs font-semibold text-[#535862] text-center w-20">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedClients.length > 0 ? (
                  paginatedClients.map((client) => (
                    <TableRow key={client.id} className="hover:bg-gray-50 transition-colors">
                      <TableCell className="font-semibold text-sm text-[#101828]">{client.id}</TableCell>
                      <TableCell className="font-semibold  text-sm text-[#101828]">{client.name}</TableCell>
                      <TableCell className="font-semibold text-sm text-[#101828]">{client.plan}</TableCell>
                      <TableCell className="font-semibold  text-sm text-[#101828]">{client.purchaseDate}</TableCell>
                      <TableCell className="font-semibold  text-sm text-[#101828]">{client.expiryDate}</TableCell>
                      <TableCell className=" font-semibold  text-right text-sm text-[#101828]">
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
                            <DropdownMenuItem
                              className="text-sm cursor-pointer"
                              onClick={() => setViewClient(client)}
                            >
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-sm cursor-pointer"
                              onClick={() => setEditClient(client)}
                            >
                              Edit Client
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-sm cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                              onClick={() => onSuspend(client.id)}
                            >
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

      {/* ── Dialogs ── */}
      <ViewClientDialog
        open={!!viewClient}
        client={viewClient}
        onClose={() => setViewClient(null)}
      />
      <EditClientDialog
        open={!!editClient}
        client={editClient}
        onClose={() => setEditClient(null)}
        onSave={(updated: Client) => {
          onEdit(updated)
          setEditClient(null)
        }}
      />
    </>
  )
}