"use client"

import { useState } from "react"
import SuperAdminClientsTable from "@/components/super-admin/client/super-admin-clients-table"
import { toast } from "sonner"
import { clients as initialClients } from "@/lib/super-admin/client.data"
import { Client } from "@/schema/super-admin/client.schema"

import { Search, Calendar, Download } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients)

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  const handleEditSave = (updated: Client) => {
    setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
    toast.success("Client updated successfully")
  }

  const handleSuspend = (id: string) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Cancelled" } : c))
    )
    toast.success("Account suspended successfully")
  }

  const handleExport = () => {
    const filtered = clients.filter((client) => {
      const matchesSearch =
        client.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.name.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        selectedCategory === "All" || client.plan === selectedCategory

      return matchesSearch && matchesCategory
    })

    if (filtered.length === 0) {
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

    const rows = filtered.map((c) => [
      c.id,
      c.name,
      c.plan,
      c.purchaseDate,
      c.expiryDate,
      c.amount,
      c.status,
    ])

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
    <div className="flex flex-col gap-4">

      {/*  HEADER */}
      <div className="flex sticky top-0 z-10 no-scrollbar flex-wrap items-center justify-between gap-4 px-4 py-3">
        <h1 className="text-lg font-semibold text-[#101828]">Clients</h1>

        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
          <Input
            placeholder="Search Client by Client ID or Name"
            className="pl-10 h-9 text-sm rounded-sm shadow-none"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Select
            value={selectedCategory}
            onValueChange={(val) => {
              setSelectedCategory(val)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="h-9 w-[200px] text-sm rounded-sm shadow-none">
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
            <SelectTrigger className="h-9 w-[130px] text-sm rounded-sm flex items-center gap-2 shadow-none">
              <Calendar className="size-4 text-gray-500" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="shadow-none">
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={handleExport}
            className="h-9 px-4 bg-secondary-4 hover:bg-secondary-5 text-white text-sm rounded-sm"
          >
            <Download className="size-4 mr-1" />
            Export
          </Button>
        </div>
      </div>

      {/*  TABLE */}
      <SuperAdminClientsTable
        clients={clients}
        onEdit={handleEditSave}
        onSuspend={handleSuspend}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
}