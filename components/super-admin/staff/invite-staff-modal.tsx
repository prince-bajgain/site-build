"use client"

import { useState } from "react"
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

  const handleSubmit = () => {
    if (!form.email || !form.role) return
    onAdd(form)
    setForm({ email: "", role: "" })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[520px] p-6  gap-0">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-lg font-semibold text-[#101828]">
            Invite New Staff
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Email Address
            </label>
            <Input
              placeholder="Enter email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="h-11 text-sm placeholder:text-[#98A2B3]  rounded-l "
            />
          </div>

          {/* Role Field */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Role
            </label>
            <Select
              value={form.role}
              onValueChange={(val) => setForm({ ...form, role: val })}
            >
              <SelectTrigger className="h-11 text-sm  text-[#98A2B3]">
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmit}
            >
              Send Invitation Link
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}