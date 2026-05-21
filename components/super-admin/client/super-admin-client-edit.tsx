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

import { useUpdateCustomer } from "@/hooks/super-admin/client"
import { showAppToast } from "@/components/common/toaster"
import { useGetTemplates } from "@/hooks/super-admin/template"

interface EditClientDialogProps {
  open: boolean
  client: any | null
  onClose: () => void
  onSave: (updated: any) => void
}

type FieldErrors = {
  name?: string
  fullName?: string
  phone?: string
  email?: string
  address?: string
  expiryDate?: string
  amount?: string
  template?: string
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-red-500 mt-1">{message}</p>
}

export function EditClientDialog({
  open,
  client,
  onClose,
}: EditClientDialogProps) {

  const [fullName, setFullName] = useState("")
  const [name, setName] = useState("")
  const [status, setStatus] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [amount, setAmount] = useState("")
  const [template, setTemplate] = useState("")
  const [location, setLocation] = useState("")

  const [errors, setErrors] = useState<FieldErrors>({})

  const { mutate: updateCustomer } = useUpdateCustomer()
  const { data: templates } = useGetTemplates()

useEffect(() => {
  if (client) {
    setName(client.name ?? "")
    setFullName(client.full_name ?? "")
    setStatus(client.is_active ? "active" : "inactive")

    setPhone(client.phone ?? "")
    setEmail(client.email ?? "")
    setAddress(client.address ?? "")

    setExpiryDate(client.expiryDate ?? "")
    setAmount(String(client.amount ?? ""))

    setTemplate(String(client.template?.id ?? ""))
    setLocation(client.location ?? "")

    setErrors({})
  }

  console.log("editclient", client)
}, [client])

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = (): boolean => {
    const newErrors: FieldErrors = {}

    if (!name.trim()) newErrors.name = "Name is required."
    if (!fullName.trim()) newErrors.fullName = "Full name is required."
    if (!phone.trim()) newErrors.phone = "Phone number is required."
    if (!email.trim()) newErrors.email = "Email is required."
    if (!address.trim()) newErrors.address = "Address is required."
    if (!expiryDate) newErrors.expiryDate = "Expiry date is required."
    if (!amount) newErrors.amount = "Amount is required."
    if (!template) newErrors.template = "Template is required."

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

 const handleSave = () => {
  if (!client || !validate()) return

  const payload = {
    full_name: fullName,
    name: name,
    amount,
    email,
    phone_number: phone,
    address,
    location,
    expire_date: expiryDate,
    is_active: status === "active",
    template: Number(template),
  }

  updateCustomer(
    {
      id: client.id,
      payload,
    },
    {
      onSuccess: (response) => {
        console.log("Update Success:", response)

        showAppToast({
          title: "Client Updated",
          subtitle: "Client details updated successfully",
        })

        onClose()
      },

      onError: (error: any) => {
        console.log("Update Error:", error)
        console.log("Error Response:", error?.response?.data)

        const data = error?.response?.data

        if (data?.email) {
          setErrors((p) => ({
            ...p,
            email: "Email already exists",
          }))
        }

        if (data?.phone_number) {
          setErrors((p) => ({
            ...p,
            phone: "Phone already exists",
          }))
        }
      },
    }
  )
}
  const inputClass = (field: keyof FieldErrors) =>
    `h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500${errors[field] ? " border-red-400 focus-visible:ring-red-300" : ""
    }`

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-155 p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">

        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Edit Client Details
          </DialogTitle>

          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="size-5" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">

            {/* Name */}
            <div className="space-y-1.5">
              <Label>Client Name <span className="text-red-500">*</span> </Label>
              <Input
                value={name}
                placeholder="Enter client name"
                onChange={(e) => {
                  setName(e.target.value)
                  clearFieldError("name")
                }}
                className={inputClass("name")}
              />
              <FieldError message={errors.name} />
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <Label>Full Name <span className="text-red-500">*</span> </Label>
              <Input
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value)
                  clearFieldError("fullName")
                }}
                className={inputClass("fullName")}
              />
              <FieldError message={errors.fullName} />
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-10">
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
              <Label>Phone <span className="text-red-500">*</span> </Label>
              <Input
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  clearFieldError("phone")
                }}
                className={inputClass("phone")}
              />
              <FieldError message={errors.phone} />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label>Email <span className="text-red-500">*</span> </Label>
              <Input
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clearFieldError("email")
                }}
                className={inputClass("email")}
              />
              <FieldError message={errors.email} />
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label>Address <span className="text-red-500">*</span> </Label>
              <Input
                placeholder="Enter your address"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  clearFieldError("address")
                }}
                className={inputClass("address")}
              />
              <FieldError message={errors.address} />
            </div>

            {/* Expiry */}
            <div className="space-y-1.5">
              <Label>Expiry Date <span className="text-red-500">*</span> </Label>
              <Input
                type="date"
                value={expiryDate}
                onChange={(e) => {
                  setExpiryDate(e.target.value)
                  clearFieldError("expiryDate")
                }}
                className={inputClass("expiryDate")}
              />
              <FieldError message={errors.expiryDate} />
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <Label>Amount <span className="text-red-500">*</span> </Label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  clearFieldError("amount")
                }}
                className={inputClass("amount")}
              />
              <FieldError message={errors.amount} />
            </div>

            {/* Template */}
            <div className="space-y-1.5">
              <Label>Template <span className="text-red-500">*</span> </Label>

              <Select value={template} onValueChange={setTemplate}>
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  {templates?.results?.map((t: any) => (
                    <SelectItem key={t.id} value={String(t.id)}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FieldError message={errors.template} />
            </div>


          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 cursor-pointer">
          <Button className="cursor-pointer" variant="outline" onClick={onClose}>
            Cancel
          </Button>

          <Button className="cursor-pointer"   onClick={handleSave}>
            Save Changes
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}