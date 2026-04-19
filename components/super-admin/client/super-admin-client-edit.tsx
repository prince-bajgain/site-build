"use client"

import { useEffect, useState } from "react"
import { X, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Client } from "@/schema/super-admin/client.schema"

interface EditClientDialogProps {
  open: boolean
  client: Client | null
  onClose: () => void
  onSave: (updated: Client) => void
}

const STATUS_OPTIONS = ["Live", "Pending", "Cancelled", "Expired"]
const PLAN_OPTIONS = ["Starter", "Pro", "Enterprise"]

export function EditClientDialog({ open, client, onClose, onSave }: EditClientDialogProps) {
  const [name, setName] = useState("")
  const [status, setStatus] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [purchaseDate, setPurchaseDate] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [plan, setPlan] = useState("")
  const [renewAmount, setRenewAmount] = useState("")

  useEffect(() => {
    if (client) {
      setName(client.name)
      setStatus(client.status)
      setPhone(client.phone ?? "")
      setEmail(client.email ?? "")
      setPurchaseDate(client.purchaseDate)
      setExpiryDate(client.expiryDate)
      setPlan(client.plan)
      setRenewAmount(String(client.amount))
    }
  }, [client])

  const handleSave = () => {
    if (!client) return
    onSave({
      ...client,
      name,
      status: status as Client["status"],
      phone,
      email,
      purchaseDate,
      expiryDate,
      plan: plan as Client["plan"],
      amount: Number(renewAmount) || client.amount,
    })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[620px] p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Edit Client Details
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

        {/* Body — 2-column grid */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">

            {/* Client Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Client Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-10 text-sm border-gray-200 focus:ring-1 focus:ring-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Phone Number</Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Purchase Date */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Purchase Date</Label>
              <div className="relative">
                <Input
                  type="date"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500 pr-9"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Expiry Date */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Expiry Date</Label>
              <div className="relative">
                <Input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500 pr-9"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Plan */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Plan</Label>
              <Select value={plan} onValueChange={setPlan}>
                <SelectTrigger className="h-10 text-sm border-gray-200 focus:ring-1 focus:ring-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PLAN_OPTIONS.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Renew Amount */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Renew Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
                  NPR
                </span>
                <Input
                  type="number"
                  value={renewAmount}
                  onChange={(e) => setRenewAmount(e.target.value)}
                  className="h-10 pl-12 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button
            variant="outline"
            className="h-10 px-6 text-sm font-medium border-gray-200 text-[#101828]"
            onClick={onClose}
          >
            Discard Changes
          </Button>
          <Button
            className="h-10 px-6 text-sm font-semibold bg-secondary-4 hover:bg-secondary-5"
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
