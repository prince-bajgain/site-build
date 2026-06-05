"use client"

import { DomainTable } from "@/components/super-admin/domain/DomainTable"

export default function DomainPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 space-y-5">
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