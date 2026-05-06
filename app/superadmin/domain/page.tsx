"use client"

import { useState, useMemo, useCallback } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import {
  AssignDomainForm,
  DomainFilterSchema,
  type Domain,
  type DomainFilter,
} from "@/schema/super-admin/domain.schema"

import { DomainTable } from "@/components/super-admin/domain/DomainTable"
import { AssignDomainDialog } from "@/components/super-admin/domain/AssignDomainDialog"

const initialDomains: Domain[] = [
  {
    id: "1",
    client: "Client",
    subdomain: "Subdomain",
    customDomain: "Custom Domain",
    dnsStatus: "Active",
    sslStatus: "Pending",
    lastUpdated: "2024-03-10",
  },
  {
    id: "2",
    client: "Client",
    subdomain: "Subdomain",
    customDomain: "Custom Domain",
    dnsStatus: "Active",
    sslStatus: "Pending",
    lastUpdated: "2024-03-10",
  },
  {
    id: "3",
    client: "Client",
    subdomain: "Subdomain",
    customDomain: "Custom Domain",
    dnsStatus: "Active",
    sslStatus: "Pending",
    lastUpdated: "2024-03-10",
  },
  {
    id: "4",
    client: "Client",
    subdomain: "Subdomain",
    customDomain: "Custom Domain",
    dnsStatus: "Active",
    sslStatus: "Pending",
    lastUpdated: "2024-03-10",
  },
]

const FILTERS = DomainFilterSchema.options

function createDomain(form: AssignDomainForm): Domain {
  return {
    id: Date.now().toString(),
    ...form,
    lastUpdated: new Date().toISOString().split("T")[0],
  }
}

export default function DomainPage() {
  const [domains, setDomains] = useState<Domain[]>(initialDomains)
  const [filter, setFilter] = useState<DomainFilter>("All")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredDomains = useMemo(() => {
    if (filter === "Active") {
      return domains.filter((d) => d.sslStatus === "Active")
    }
    if (filter === "Pending") {
      return domains.filter((d) => d.sslStatus === "Pending")
    }
    return domains
  }, [domains, filter])

  const handleAdd = useCallback((form: AssignDomainForm) => {
    setDomains((prev) => [createDomain(form), ...prev])
  }, [])

  const handleFilterChange = useCallback((f: DomainFilter) => {
    setFilter(f)
  }, [])

  return (
    <>
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* Page title */}
        <h1 className="text-2xl font-bold text-[#101828]">Domain</h1>

        {/* Filter tabs */}
        <div className="flex items-center gap-1  bg-gray-50 p-2 rounded-sm w-70">
          {FILTERS.map((f) => (
              <button
            key={f}
            onClick={() => handleFilterChange(f)}
            className={cn(
              "px-5 py-1.5 cursor-pointer rounded text-sm font-medium border transition-colors",
              filter === f
                ? "bg-white border-gray-300 text-[#101828] "
                : "bg-transparent border-transparent text-gray-500 hover:text-[#101828]"
            )}
          >
            {f}
          </button>
          ))}
        </div>

        {/* Table card */}
        <div className="bg-white rounded-sm border border-gray-200">
          {/* Card header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <span className="text-sm font-semibold text-[#101828]">
              Domain
            </span>

            <Button
              onClick={() => setDialogOpen(true)}
              className="gap-2 bg-secondary-4 hover:bg-secondary-5 text-white font-semibold rounded-sm h-10 px-4 text-sm"
            >
              <Plus className="size-4" />
              Assign New Domain
            </Button>
          </div>

          <DomainTable domains={filteredDomains} />
        </div>
      </div>

      <AssignDomainDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onAdd={handleAdd}
      />
    </>
  )
}