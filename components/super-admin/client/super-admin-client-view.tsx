"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Client } from "@/schema/super-admin/client.schema"

interface ViewClientDialogProps {
  open: boolean
  client: Client | null
  onClose: () => void
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function ViewClientDialog({ open, client, onClose }: ViewClientDialogProps) {
  if (!client) return null

  const fields = [
    { label: "Client ID", value: `#${client.id}` },
    { label: "Client Name", value: client.name },
    { label: "Plan", value: client.plan },
    { label: "Purchase Date", value: client.purchaseDate },
    { label: "Expiry Date", value: client.expiryDate },
    { label: "Status", value: client.status },
  ]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px] p-0 gap-0 rounded-none overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Client Details
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-gray-400 hover:text-gray-700 -mr-1"
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">

          {/* Avatar + name + contact */}
          <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              {getInitials(client.name)}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{client.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {client.phone ?? "—"}
                {client.email ? (
                  <>
                    <span className="mx-1.5">·</span>
                    {client.email}
                  </>
                ) : null}
              </p>
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-4">
            {fields.map(({ label, value }) => (
              <div key={label}>
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wide mb-0.5">
                  {label}
                </p>
                <p className="text-sm font-semibold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          {/* Total Amount banner */}
          <div className="flex items-center justify-between rounded-lg bg-[#18349B] px-4 py-3">
            <span className="text-sm font-medium text-white">Total Amount Paid Till Now</span>
            <span className="text-sm font-bold text-white">
              Rs {client.amount.toLocaleString()}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}