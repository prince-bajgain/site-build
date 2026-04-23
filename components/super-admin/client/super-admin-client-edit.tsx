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
import { useUpdateClient } from "@/hooks/super-admin/client"

interface EditClientDialogProps {
  open: boolean
  client: any | null
  onClose: () => void
  onSave: (updated: any) => void
}


export function EditClientDialog({
  open,
  client,
  onClose,
  onSave,
}: EditClientDialogProps) {
  const [full_name, setfull_name] = useState("")
  const [status, setStatus] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [purchaseDate, setPurchaseDate] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [plan, setPlan] = useState("")
  const [renewAmount, setRenewAmount] = useState("")

  const { mutate: updateClient } = useUpdateClient()

  useEffect(() => {
    if (client) {
      console.log("EDIT CLIENT:", client) // 🔥 debug

      setfull_name(client.full_name ?? "")
      setStatus(client.status ?? "")
      setPhone(client.phone_number ?? "")
      setEmail(client.email ?? "")
      setPurchaseDate(client.purchaseDate ?? "")
      setExpiryDate(client.expiryDate ?? "")
      setPlan(client.plan ?? "")
      setRenewAmount(String(client.amount ?? 0))
    }
  }, [client])

  const handleSave = () => {
    if (!client) return

    updateClient({
      id: client.id,
      payload: {
        full_name,
        is_active: status === "active",
        phone_number: phone,
        email,
        purchaseDate,
        expiryDate,
        amount: String(renewAmount || "0"),
      } as any,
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

        {/* Body */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">

            {/* Client Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Client Name</Label>
              <Input
                value={full_name}
                onChange={(e) => setfull_name(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-10 text-sm border-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Phone Number</Label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 text-sm border-gray-200"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 text-sm border-gray-200"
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
                  className="h-10 text-sm border-gray-200 pr-9"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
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
                  className="h-10 text-sm border-gray-200 pr-9"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              </div>
            </div>

            {/* Plan */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Plan</Label>
              <Select value={plan} onValueChange={setPlan}>
                <SelectTrigger className="h-10 text-sm border-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="starter">Starter</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Renew Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  NPR
                </span>
                <Input
                  type="number"
                  value={renewAmount}
                  onChange={(e) => setRenewAmount(e.target.value)}
                  className="h-10 pl-12 text-sm border-gray-200"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button variant="outline" onClick={onClose}>
            Discard Changes
          </Button>
          <Button onClick={handleSave} disabled={!full_name.trim()}>
            Save Changes
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}