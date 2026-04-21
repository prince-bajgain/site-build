"use client"

import { useState } from "react"
import { Download, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { InviteStaffModal } from "@/components/super-admin/staff/invite-staff-modal"
import { useDeleteStaff, useGetStaff, useInviteStaff } from "@/hooks/super-admin/staff"
import { StaffTable } from "@/components/super-admin/staff/super-admin-staff-table"


export default function StaffPage() {
  const [openModal, setOpenModal] = useState(false)

  const { data, } = useGetStaff()
  const inviteStaffMutation = useInviteStaff()
  const deleteStaffMutation = useDeleteStaff()

  const staff = data?.results ?? data?.data ?? [] 

  const exportToCSV = () => {
    if (!staff.length) return

    const headers = ["User Name", "Email", "Role"]

    const rows = staff.map((s: any) => [
      s.user?.full_name || "",
      s.user?.email || "",
      s.role || "",
    ])

    const csvContent = [headers, ...rows].map(r => r.join(",")).join("\n")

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

  // CREATE 
  const addStaff = (data: { email: string; role: string }) => {
    inviteStaffMutation.mutate({
      full_name: data.email.split("@")[0],
      email: data.email,
      role: data.role,
    }, {
      onSuccess: () => setOpenModal(false)
    })
  }

  // DELETE 
  const handleDelete = (id: number) => {
    deleteStaffMutation.mutate(id)
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Staff</h1>

        <Button
          onClick={exportToCSV}
          className="gap-2 cursor-pointer px-5 h-10 bg-primary-6 text-white hover:bg-primary-6/90"
        >
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Card */}
      <div className="rounded-sm mx-auto bg-white border border-gray-200">

        {/* Top Bar */}
        <div className="flex justify-between items-center px-5 py-2">
          <span>Staff</span>

          <Button
            onClick={() => setOpenModal(true)}
            className="gap-2 cursor-pointer bg-primary-6 text-white hover:bg-primary-6/90"
          >
            <Plus className="size-4" />
            Invite New Staff
          </Button>
        </div>

        <hr />

        {/* Table */}
        <StaffTable
          staff={staff}
          deleteStaff={handleDelete}
        />

        {/* Modal */}
        <InviteStaffModal
          open={openModal}
          setOpen={setOpenModal}
          onAdd={addStaff}
        />

      </div>
    </div>
  )
}