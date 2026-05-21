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
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <span className="text-[16px] text-neutral-11">
            Domain
          </span>
        </div>

        {/* Table wrapper */}
        <div className="w-full overflow-x-auto">
          <DomainTable />
        </div>
      </div>
    </div>
  )
}