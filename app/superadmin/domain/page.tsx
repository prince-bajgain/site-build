"use client"

import { DomainTable } from "@/components/super-admin/domain/DomainTable"

export default function DomainPage() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      {/* Page title */}
      <h1 className="text-2xl font-bold text-[#101828]">Domain</h1>

      {/* Table card */}
      <div className="bg-neutral-1 rounded-sm border border-gray-200">
        {/* Card header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <span className="text-sm font-semibold text-[#101828]">
            Domain
          </span>
        </div>

        <DomainTable />
      </div>
    </div>
  )
}