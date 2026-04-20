"use client"

import { useState } from "react"
import { Download, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StaffTable } from "@/components/super-admin/staff/super-admin-staff-table"
import { initialStaff } from "@/lib/super-admin/staff.data"
import { StaffMember } from "@/schema/super-admin/staff.schema"
import { toast } from "sonner"
import { InviteStaffModal } from "@/components/super-admin/staff/invite-staff-modal"


export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff)
  const [openModal, setOpenModal] = useState(false)

  const exportToCSV = () => {
    if (staff.length === 0) return

    const headers = ["User Name", "Email", "Role", "Permissions"]

    const rows = staff.map((s) => [
      s.userName || "",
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

    toast.success("Staff exported successfully")
  }

  const addStaff = (data: {
    email: string
    role: any // Use any or cast to bypass enum strictness if necessary, but ideally should match schema
  }) => {
    const newStaff: StaffMember = {
      id: crypto.randomUUID(),
      email: data.email,
      role: data.role,
      userName: data.email.split("@")[0], // Default userName to email prefix
      permissions: true,
    }

    setStaff((prev) => [newStaff, ...prev])
    toast.success("Staff added successfully")
  }

  const togglePermission = (id: string) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, permissions: !s.permissions } : s
      )
    )
    toast.success("Staff permission toggled successfully")
  }

  const deleteStaff = (id: string) => {
    setStaff((prev) => prev.filter((s) => s.id !== id))
    toast.success("Staff deleted successfully")
  }

  return (
    <div className=" space-y-5">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Staff</h1>

        <Button onClick={exportToCSV} className="gap-2 px-5 h-10 bg-primary-6 text-white hover:bg-primary-6/90 cursor-pointer">
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Card */}
      <div className="rounded-sm mx-auto bg-white border border-gray-200">

        {/* Top Bar */}
        <div className="flex justify-between items-center px-5 py-2 border-none">
          <span className="">Staff</span>

          <Button onClick={() => setOpenModal(true)} className="gap-2 cursor-pointer border-none bg-primary-6 text-white hover:bg-primary-6/90">
            <Plus className="size-4" />
            Invite New Staff
          </Button>
        </div>
        <hr />

        {/* Table */}
        <StaffTable
          staff={staff}
          togglePermission={togglePermission}
          deleteStaff={deleteStaff}
        />

        {/* Invite modal */}
        <InviteStaffModal
          open={openModal}
          setOpen={setOpenModal}
          onAdd={addStaff}
        />

      </div>
    </div>
  )
}
