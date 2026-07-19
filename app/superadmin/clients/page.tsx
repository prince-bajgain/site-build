"use client"

import { useState } from "react"
import SuperAdminClientsTable from "@/components/super-admin/client/super-admin-clients-table"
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
import { useDeleteClient, useGetClient } from "@/hooks/super-admin/client"
import { useGetTemplates } from "@/hooks/super-admin/template"
import { useDebounce } from "@/hooks/useDebounce"
import { toast } from "sonner"
import BrokersTable from "@/components/super-admin/broker/broker-table"

type DateRangeValue = "week" | "month" | "year"

export default function ClientsPage() {
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("All")
  const [selectedDate, setSelectedDate] = useState<string | undefined>()
  const [startDate, setStartDate] = useState<string | undefined>()
  const [endDate, setEndDate] = useState<string | undefined>()
  const [dateRange, setDateRange] = useState<DateRangeValue>("week")
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(searchQuery, 400)

  const { data: templates } = useGetTemplates()

  const { data: clientResponse } = useGetClient(page, {
    search: debouncedSearch || undefined,
    template: selectedTemplate !== "All" ? selectedTemplate : undefined,
    created_at: selectedDate,
    start_date: startDate,
    end_date: endDate,
  })

  const clients = clientResponse?.data || []
  const totalPages = clientResponse?.totalPages || 0
  const currentPage = clientResponse?.currentPage || 1

  const deleteClientMutation = useDeleteClient()

  const handleEditSave = () => {
    toast.success("Client Updated")
  }

  const handleDelete = (id: number) => {
    deleteClientMutation.mutate(id, {
      onSuccess: () => {
        toast.success("Client Deleted")
      },
      onError: () => {
        toast.error("Failed to delete client")
      },
    })
  }

  const handleExport = () => {
    if (clients.length === 0) {
      toast.error("No Clients")
      return
    }

    const headers = ["Client ID", "Client Name", "Plan", "Purchase Date", "Expiry Date", "Amount", "Status"]
    const rows = clients.map((c: any) => [
      c.id, c.full_name, c.planning, c.purchaseDate, c.expiryDate, c.amount,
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

    toast.success("Clients Exported")
  }

  const handleDateRangeChange = (value: DateRangeValue) => {
    setDateRange(value)
    setPage(1)

    const now = new Date()
    const pad = (n: number) => String(n).padStart(2, "0")
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

    const today = fmt(now)

    if (value === "week") {
      const weekAgo = new Date(now)
      weekAgo.setDate(now.getDate() - 7)
      setSelectedDate(undefined)
      setStartDate(fmt(weekAgo))
      setEndDate(today)
    }

    else if (value === "month") {
      const monthAgo = new Date(now)
      monthAgo.setMonth(now.getMonth() - 1)
      setSelectedDate(undefined)
      setStartDate(fmt(monthAgo))
      setEndDate(today)
    }

    else if (value === "year") {
      const yearAgo = new Date(now)
      yearAgo.setFullYear(now.getFullYear() - 1)
      setSelectedDate(undefined)
      setStartDate(fmt(yearAgo))
      setEndDate(today)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4">
        {/* HEADER */}
        <div className="flex flex-col gap-3 px-1 py-2 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center justify-between gap-3 lg:justify-start">
            <h1 className="text-lg font-semibold text-[#101828] shrink-0">Clients</h1>

            <Button
              onClick={() => router.push("/superadmin/clients/new")}
              size="sm"
              className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7 lg:hidden"
            >
              <Plus className="size-4 mr-1" />
              <span className="hidden xs:inline">Add Client</span>
            </Button>
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-sm lg:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
            <Input
              placeholder="Search Client by Name"
              className="pl-10 h-9 text-sm rounded-sm shadow-none w-full"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setPage(1)
              }}
            />
          </div>

          {/* Controls: wrap on small/medium screens, single row on desktop */}
          <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap">
            <Button
              onClick={() => router.push("/superadmin/clients/new")}
              className="hidden h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7 lg:inline-flex"
            >
              <Plus className="size-4 mr-1" />
              Add Client
            </Button>

            <Select
              value={selectedTemplate}
              onValueChange={(val) => {
                setSelectedTemplate(val)
                setPage(1)
              }}
            >
              <SelectTrigger className="h-9 flex-1 min-w-[140px] sm:w-45 sm:flex-none text-sm rounded-sm shadow-none cursor-pointer">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Templates</SelectItem>
                {templates?.results?.map((template: any) => (
                  <SelectItem key={template.id} value={String(template.id)}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <DateRangePage value={dateRange} onChange={handleDateRangeChange} />

            <Button
              onClick={handleExport}
              className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7"
            >
              <Download className="size-4 mr-1" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <SuperAdminClientsTable
            clients={clients}
            onEdit={handleEditSave}
            onDelete={handleDelete}
            page={currentPage}
            setPage={setPage}
            totalPages={totalPages}
          />
        </div>
      </div>
    </div>
  )
}