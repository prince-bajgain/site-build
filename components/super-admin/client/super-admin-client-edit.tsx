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
import { showAppToast } from "@/components/common/toaster"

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
  const [name, setName] = useState("")
  const [fullName, setFullName] = useState("")
  const [status, setStatus] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [amount, setAmount] = useState("")
  const [planning, setPlanning] = useState("")

  const { mutate: updateClient } = useUpdateClient()

  useEffect(() => {
    if (client) {
      setName(client.name ?? "")
      setFullName(client.full_name ?? "")
      setStatus(client.is_active ? "active" : "inactive")
      setPhone(client.phone_number ?? "")
      setEmail(client.email ?? "")
      setAddress(client.address ?? "")
      setExpiryDate(client.expiryDate ?? client.expire_date ?? "")
      setAmount(String(client.amount ?? 0))
      setPlanning(client.planning ?? "")
    }
  }, [client])

  const handleSave = () => {
    if (!client) return

    updateClient(
      {
        id: client.id,
        payload: {
          name,
          full_name: fullName,
          is_active: status === "active" ? true : false,
          phone_number: phone,
          email,
          address,
          expire_date: expiryDate,
          amount: Number(amount),
          planning,
        },
      },
      {
        onSuccess: () => {
          showAppToast({
            title: "Client Updated",
            subtitle: "Client details updated successfully",
          })
          onClose()
        },
        onError: (error: any) => {

          const data = error?.response?.data

          let message = "Failed to create client."

          if (data && typeof data === "object") {
            message = Object.entries(data)
              .map(([field, errors]) => {
                const errorText = Array.isArray(errors)
                  ? errors.join(", ")
                  : errors

                return `${field}: ${errorText}`
              })
              .join(" | ")
          }

          showAppToast({
            title: "Missing Address",
            subtitle: "Looks like you forgot to add your address.",
          })
        }
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-155 p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">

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
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Full Name</Label>
              <Input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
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
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Address</Label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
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

            {/* Amount */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
                  Rs
                </span>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-10 pl-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
                />
              </div>
            </div>

            {/* Plan */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Plan</Label>
              <Input
                value={planning}
                onChange={(e) => setPlanning(e.target.value)}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
                placeholder="Enter planning"
              />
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
            className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7"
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