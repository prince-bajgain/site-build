"use client"

import { useEffect, useState } from "react"
import { X, Calendar, Layout } from "lucide-react"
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
import { useGetTemplates } from "@/hooks/super-admin/template"
import { showAppToast } from "@/components/common/toaster"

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
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-red-500 mt-1">{message}</p>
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
  const [template, setTemplate] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})

  const { mutate: updateClient } = useUpdateClient()
  const { data: templates } = useGetTemplates()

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
      setTemplate(client.template?.id ? String(client.template.id) : "")
      setErrors({})
    }
  }, [client])

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = (): boolean => {
    const newErrors: FieldErrors = {}

    if (!name.trim()) newErrors.name = "Client name is required."
    if (!fullName.trim()) newErrors.fullName = "Full name is required."
    if (!phone.trim()) newErrors.phone = "Phone number is required."
    if (!email.trim()) newErrors.email = "Email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Enter a valid email address."
    if (!address.trim()) newErrors.address = "Address is required."
    if (!expiryDate) newErrors.expiryDate = "Expiry date is required."
    if (!amount) newErrors.amount = "Amount is required."
    else if (isNaN(Number(amount)) || Number(amount) <= 0)
      newErrors.amount = "Enter a valid positive amount."

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!client) return
    if (!validate()) return

    updateClient(
      {
        id: client.id,
        payload: {
          name,
          full_name: fullName,
          is_active: status === "active",
          phone_number: phone,
          email,
          address,
          expire_date: expiryDate,
          amount: Number(amount),
        },
      },
      {
        onSuccess: () => {
          // Create updated client object with all changes including template
          const updatedTemplate = template !== String(client.template?.id) 
            ? templates?.results?.find((t: any) => String(t.id) === template)
            : client.template

          const updatedClient = {
            ...client,
            name,
            full_name: fullName,
            is_active: status === "active",
            phone_number: phone,
            email,
            address,
            expire_date: expiryDate,
            expiryDate: expiryDate,
            amount: Number(amount),
            template: updatedTemplate,
            planning: updatedTemplate?.name || client.planning,
            plan: updatedTemplate?.id ? String(updatedTemplate.id) : client.plan,
          }
          
          // Call onSave to update the parent table
          onSave(updatedClient)
          onClose()
        },
        onError: (error: any) => {
          const data = error?.response?.data

          if (data && typeof data === "object") {
            const serverErrors: FieldErrors = {}

            if (data.email) serverErrors.email = "Email is already registered."
            if (data.phone || data.phone_number)
              serverErrors.phone = "Phone number is invalid or already exists."
            if (data.address) serverErrors.address = "Address is invalid."
            if (data.name) serverErrors.name = "Client name is already taken."

            if (Object.keys(serverErrors).length > 0) {
              setErrors((prev) => ({ ...prev, ...serverErrors }))
            } else {
              const message = Object.entries(data)
                .map(([field, errs]) =>
                  `${field}: ${Array.isArray(errs) ? errs.join(", ") : errs}`
                )
                .join(" | ")
              showAppToast({ title: "Error", subtitle: message })
            }
          } else {
            showAppToast({ title: "Error", subtitle: "Failed to update client." })
          }
        },
      }
    )
  }

  const inputClass = (field: keyof FieldErrors) =>
    `h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500${errors[field] ? " border-red-400 focus-visible:ring-red-300" : ""}`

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
              <Label className="text-sm font-medium text-gray-700">
                Client Name <span className="text-red-500">*</span>
              </Label>
              <Input
                value={name}
                onChange={(e) => { setName(e.target.value); clearFieldError("name") }}
                className={inputClass("name")}
              />
              <FieldError message={errors.name} />
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                value={fullName}
                onChange={(e) => { setFullName(e.target.value); clearFieldError("fullName") }}
                className={inputClass("fullName")}
              />
              <FieldError message={errors.fullName} />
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
              <Label className="text-sm font-medium text-gray-700">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                value={phone}
                onChange={(e) => { setPhone(e.target.value); clearFieldError("phone") }}
                placeholder="Enter phone number"
                className={inputClass("phone")}
              />
              <FieldError message={errors.phone} />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearFieldError("email") }}
                className={inputClass("email")}
              />
              <FieldError message={errors.email} />
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Address <span className="text-red-500">*</span>
              </Label>
              <Input
                value={address}
                onChange={(e) => { setAddress(e.target.value); clearFieldError("address") }}
                placeholder="Enter address"
                className={inputClass("address")}
              />
              <FieldError message={errors.address} />
            </div>

            {/* Expiry Date */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Expiry Date <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => { setExpiryDate(e.target.value); clearFieldError("expiryDate") }}
                  className={`${inputClass("expiryDate")} pr-9`}
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
              </div>
              <FieldError message={errors.expiryDate} />
            </div>

            {/* Amount */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Amount <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
                  Rs
                </span>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => { setAmount(e.target.value); clearFieldError("amount") }}
                  className={`${inputClass("amount")} pl-10`}
                />
              </div>
              <FieldError message={errors.amount} />
            </div>

            {/* Template */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Template
              </Label>
              <Select 
                value={template} 
                onValueChange={(val) => { setTemplate(val) }}
              >
                <SelectTrigger className="h-10 text-sm border-gray-200">
                  <div className="flex items-center gap-2">
                    <Layout className="size-4 text-gray-400" />
                    <SelectValue placeholder="Select a template" />
                  </div>
                </SelectTrigger>
               <SelectContent>
                {templates?.results?.map((tmpl: any) => (
                  <SelectItem key={tmpl.id} value={String(tmpl.id)}>
                    {tmpl.name}
                  </SelectItem>
                ))}
              </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">For reference only - template changes are managed separately</p>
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
          >
            Save Changes
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}