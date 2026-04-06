"use client"

import { useState } from "react"
import { Download, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StaffTable } from "@/components/super-admin/super-admin-staff-table"
import { initialStaff } from "@/lib/super-admin/staff.data"
import { StaffMember } from "@/schema/super-admin/staff.schema"


export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff)

  const togglePermission = (id: string) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, permissions: !s.permissions } : s
      )
    )
  }

  const deleteStaff = (id: string) => {
    setStaff((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className=" space-y-5">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Staff</h1>

        <Button className="gap-2 px-5 h-10">
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Card */}
      <div className="border bg-white shadow-sm overflow-hidden">

        {/* Top Bar */}
        <div className="flex justify-between items-center px-5 py-2 border-b">
          <span className="">Staff</span>

          <Button className="gap-2">
            <Plus className="size-4" />
            Invite New Staff
          </Button>
        </div>

        {/* Table */}
        <StaffTable
          staff={staff}
          togglePermission={togglePermission}
          deleteStaff={deleteStaff}
        />

      </div>
    </div>
  )
}