"use client"

import { useState } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Props {
  open: boolean
  setOpen: (val: boolean) => void
  onAdd: (data: {
    email: string
    role: string
  }) => void
}

export function InviteStaffModal({ open, setOpen, onAdd }: Props) {
  const [form, setForm] = useState({ email: "", role: "" })
  const router = useRouter()

  const handleSubmit = () => {
    if (!form.email || !form.role) return
    
    // Mock user existence check
    const existingUsers = ["admin@youthit.com", "test@test.com", "admin@admin.com"]
    if (existingUsers.includes(form.email.trim().toLowerCase())) {
      toast.error("User already existed.")
      return
    }

    onAdd(form)
    toast.success("Invitation link sent successfully!")
    setForm({ email: "", role: "" })
    setOpen(false)

    // Simulate clicking the invitation link (this mocks user email experience directly to Dashboard for demonstration)
    setTimeout(() => {
      router.push("/superadmin/dashboard?createPassword=true")
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[520px] p-6 gap-0">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-lg font-semibold text-[#101828]">
            Invite New Staff
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Email Address
            </label>
            <Input
              placeholder="Enter email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="h-11 text-sm placeholder:text-[#98A2B3]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Role
            </label>
            <Select
              value={form.role}
              onValueChange={(val) => setForm({ ...form, role: val })}
            >
              <SelectTrigger className="h-11 text-sm text-[#344054]">
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Owner">Owner</SelectItem>
                <SelectItem value="Manager">Manager</SelectItem>
                <SelectItem value="Developer">Developer</SelectItem>
                <SelectItem value="Support Technician">Support Technician</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="cursor-pointer bg-primary-6 text-white hover:bg-primary-6/90" onClick={handleSubmit}>
              Send Invitation Link
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
