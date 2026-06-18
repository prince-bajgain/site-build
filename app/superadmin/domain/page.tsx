"use client"

import { DomainTable } from "@/components/super-admin/domain/DomainTable"

export default function DomainPage() {
  return (
    <div className="w-full max-w-7xl mx-auto py-3 space-y-4">
      {/* Page title */}
      <h1 className="text-[22px] font-bold text-neutral-11">
        Domain
      </h1>

      {/* Card */}
      <div className="w-full bg-neutral-1 rounded-sm border border-gray-200 overflow-hidden">

        {/* Table wrapper */}
        <div className="w-full overflow-x-auto">
          <DomainTable />
        </div>
      </div>
    </div>
  )
}