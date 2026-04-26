"use client"


import { useState } from "react"
import SuperAdminClientsTable from "@/components/super-admin/client/super-admin-clients-table"
import { showAppToast } from "@/components/common/toaster"
import { Client } from "@/schema/super-admin/client.schema"
import { Search, Download, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import DateRangePage from "@/components/super-admin/super-admin-date-range"
import { useRouter } from "next/navigation"
import { useDeleteClient } from "@/hooks/super-admin/client"
import { useGetTemplates } from "@/hooks/super-admin/template"


export default function ClientsPage() {
  const router = useRouter()
  const { data: templates } = useGetTemplates()
  const [clients, setClients] = useState<Client[]>([])
  const deleteClientMutation = useDeleteClient()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  const handleEditSave = (updated: Client) => {
    setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
    showAppToast({
      title: "Client Updated",
      subtitle: "Client was updated successfully",
    })
  }

  const handleDelete = (id: number) => {
    deleteClientMutation.mutate(id, {
      onSuccess: () => {
        setClients((prev) => prev.filter((c) => c.id !== id))
        showAppToast({
          title: "Client Deleted",
          subtitle: "Client was deleted successfully",
        })
      },
      onError: () => {
        showAppToast({
          title: "Error",
          subtitle: "Failed to delete client",
        })
      },
    })
  }

  const handleExport = () => {
    const filtered = clients.filter((client) => {
      const matchesSearch =
        client.id.toString().toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.name.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        selectedCategory === "All" || client.template?.name === selectedCategory

      return matchesSearch && matchesCategory
    })

    if (filtered.length === 0) {
      showAppToast({
        title: "No Clients",
        subtitle: "No clients to export",
      })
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
      c.template?.name,
      c.created_at,
      c.expire_date,
      c.amount,
      c.is_active ? "Active" : "Inactive",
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

    showAppToast({
      title: "Clients Exported",
      subtitle: "Clients were exported successfully",
    })
  }

  return (
    <div className="flex flex-col gap-4">

      {/* HEADER */}
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        {/* LEFT TITLE */}
        <h1 className="text-lg font-semibold text-[#101828] shrink-0">
          Clients
        </h1>

        {/* CENTER SEARCH */}
        <div className="relative flex-1 max-w-sm flex items-center gap-2">

          <div className="flex flex-1 max-w-sm items-center gap-2">

            {/* SEARCH INPUT */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />

              <Input
                placeholder="Search Client by Client ID or Name"
                className="pl-10 h-9 text-sm rounded-sm shadow-none w-full"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>
          </div>

        </div>

        {/* RIGHT FILTERS */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Add Client Button */}
          <Button
            onClick={() => router.push("/superadmin/clients/new")}
            className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7"
          >
            <Plus className="size-4 mr-1" />
            Add Client
          </Button>

          {/* Category Filter */}
          <Select
            value={selectedCategory}
            onValueChange={(val) => {
              setSelectedCategory(val)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="h-9 w-45 text-sm rounded-sm shadow-none">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Templates</SelectItem>
              {templates?.map((template: any) => (
                <SelectItem key={template.id} value={String(template.id)}>
                  {template.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* DATE RANGE */}
          <div className="h-9">
            <DateRangePage />
          </div>

          <Button
            onClick={handleExport}
            className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7"
          >
            <Download className="size-4 mr-1" />
            Export
          </Button>

        </div>
      </div>

      {/* TABLE */}
      <SuperAdminClientsTable
        onEdit={handleEditSave}
        onDelete={handleDelete}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
}