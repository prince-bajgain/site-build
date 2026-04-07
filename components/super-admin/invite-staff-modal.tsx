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

interface Props {
  open: boolean
  setOpen: (val: boolean) => void
  onAdd: (data: {
    userName: string
    email: string
    role: string
  }) => void
}

export function InviteStaffModal({ open, setOpen, onAdd }: Props) {
  const [form, setForm] = useState({
    userName: "",
    email: "",
    role: "",
  })

  const handleSubmit = () => {
    if (!form.userName || !form.email || !form.role) return

    onAdd(form)

    setForm({ userName: "", email: "", role: "" })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite New Staff</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <Input
            placeholder="User Name"
            value={form.userName}
            onChange={(e) =>
              setForm({ ...form, userName: e.target.value })
            }
          />

          <Input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <Input
            placeholder="Role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          />

          <Button onClick={handleSubmit} className="w-full">
            Add Staff
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}