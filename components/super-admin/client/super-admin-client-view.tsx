"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ClientListItem } from "@/hooks/super-admin/client"


interface ViewClientDialogProps {
  open: boolean
  client: ClientListItem | null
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

function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "—"
  try {
    return new Date(dateString).toISOString().split("T")[0]
  } catch {
    return "—"
  }
}


export function ViewClientDialog({ open, onClose, client }: ViewClientDialogProps) {

  const fields = [
    { label: "Client ID", value: `#${client?.id ?? "—"}` },
    { label: "Client Name", value: client?.full_name ?? "—" },
    { label: "Plan", value: client?.template?.name ?? "—" },
    { label: "Purchase Date", value: formatDate(client?.purchaseDate) },
    { label: "Expiry Date", value: formatDate(client?.expiryDate) },
    { label: "Status", value: client?.is_active ? "Active" : "Inactive" },
  ]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-125 p-0 gap-0 rounded-sm overflow-hidden shadow-xl [&>button:last-child]:hidden">

        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-5 py-3 border-b border-gray-100">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Client Details
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 
             focus:outline-none focus:ring-0 focus-visible:ring-0 
             border-0 shadow-none"
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="px-5 py-5 space-y-5">
          <div className="bg-gray-50 rounded-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="px-3 mt-4">
                <p className="text-sm font-semibold text-gray-900">
                  {client?.full_name ?? "—"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {client?.phone_number ?? "—"}
                  {client?.email && (
                    <>
                      <span className="mx-2">•</span>
                      {client.email}
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-3 gap-5 p-4">
              {fields.map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wide mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Banner */}
          <div className="flex items-center justify-between rounded-sm bg-primary-6 px-4 py-3 shadow-md">
            <span className="text-sm font-medium text-white">
              Total Amount Paid
            </span>
            <span className="text-base font-medium text-white">
              Rs {(Number(client?.amount ?? 0)).toLocaleString()}
            </span>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  )
}
