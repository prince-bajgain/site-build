"use client"

import { useState } from "react"
import { Download, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StaffTable } from "@/components/super-admin/super-admin-staff-table"
import { initialStaff } from "@/lib/super-admin/staff.data"
import { StaffMember } from "@/schema/super-admin/staff.schema"


export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff)

  const exportToCSV = () => {
    if (staff.length === 0) return

    const headers = ["User Name", "Email", "Role", "Permissions"]

    const rows = staff.map((s) => [
      s.userName,
      s.email,
      s.role,
      s.permissions ? "Enabled" : "Disabled",
    ])

    const csvContent =
      [headers, ...rows]
        .map((row) => row.join(","))
        .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", "staff.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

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

        <Button onClick={exportToCSV} className="gap-2 px-5 h-10">
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Card */}
      <div className="rounded-none mx-auto bg-white border border-gray-200 shadow-sm">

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