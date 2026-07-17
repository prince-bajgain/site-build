"use client"

import { useEffect, useState } from "react"
import { X, Layout, CalendarIcon, Eye, EyeOff, Globe, Rocket, FlaskConical, Terminal } from "lucide-react"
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
// import { showAppToast } from "@/components/common/toaster"
import { useGetTemplates } from "@/hooks/super-admin/template"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { toast } from "sonner"

interface EditClientDialogProps {
  open: boolean
  client: any | null
  onClose: () => void
  onSave: (updated: any) => void
}

type FieldErrors = {
  name?: string
  fullName?: string
  password?: string
  frontendDomain?: string
  phone?: string
  email?: string
  address?: string
  expiryDate?: string
  amount?: string
  planning?: string
  selectedTemplate?: string
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-red-500 mt-1">{message}</p>
}

// Domain suggestion config (same as create-client form)
type DomainEnvKey = "production" | "staging" | "localhost"

const DOMAIN_ENVIRONMENTS: {
  key: DomainEnvKey
  label: string
  protocol: "https://" | "http://"
  suffix: string
  icon: typeof Rocket
}[] = [
    { key: "production", label: "Production", protocol: "https://", suffix: ".sajilows.com", icon: Rocket },
    { key: "staging", label: "Staging", protocol: "https://", suffix: ".sajilows-app.hamroyouthit.com", icon: FlaskConical },
    { key: "localhost", label: "Localhost", protocol: "http://", suffix: ".localhost:3000", icon: Terminal },
  ]

function extractDomainBaseName(value: string): string {
  let v = value.trim()
  if (!v) return ""

  v = v.replace(/^https?:\/\//i, "")

  for (const env of DOMAIN_ENVIRONMENTS) {
    if (v.toLowerCase().endsWith(env.suffix.toLowerCase())) {
      return v.slice(0, v.length - env.suffix.length)
    }
  }

  // Fallback: whatever precedes the first dot (or the whole string if no dot yet)
  const firstDotIndex = v.indexOf(".")
  return firstDotIndex === -1 ? v : v.slice(0, firstDotIndex)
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
  const [password, setPassword] = useState("")
  const [frontendDomain, setFrontendDomain] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [expiryDate, setExpiryDate] = useState<Date | undefined>(undefined)
  const [amount, setAmount] = useState("")
  const [planning, setPlanning] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [showDomainSuggestions, setShowDomainSuggestions] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  const { mutate: updateClient } = useUpdateClient()
  const { data: templates } = useGetTemplates()

  useEffect(() => {
    if (client) {
      setName(client.name ?? "")
      setFullName(client.full_name ?? "")
      setStatus(client.is_active ? "active" : "inactive")
      setExpiryDate(client.expire_date ? new Date(client.expire_date) : undefined)
      setAmount(String(client.amount ?? 0))
      setPlanning(client.planning ?? "")
      setSelectedTemplate(String(client.template?.id ?? ""))

      setPhone(
        client.phone_number
          ? client.phone_number.replace(/\D/g, "").replace(/^977/, "")
          : ""
      )
      setEmail(client.email ?? "")
      setAddress(client.location ?? "")
      setPassword("")
      setFrontendDomain(client.frontend_domain ?? "")
      setErrors({})
    }
  }, [client])

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const isValidNepalPhone = (value: string) => {
    return /^98\d{8}$/.test(value)
  }

  const domainBaseName = extractDomainBaseName(frontendDomain)

  const validate = (): boolean => {
    const newErrors: FieldErrors = {}

    if (!name.trim()) newErrors.name = "Client name is required."
    if (!fullName.trim()) newErrors.fullName = "Full name is required."
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required."
    } else if (!isValidNepalPhone(phone)) {
      newErrors.phone = "Enter a valid phone number starting with 98 and followed by 8 digits."
    }
    if (password && password.length < 8)
      newErrors.password = "Password must be at least 8 characters."
    if (!frontendDomain.trim()) newErrors.frontendDomain = "Frontend domain is required."
    if (!email.trim()) newErrors.email = "Email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Enter a valid email address."
    if (!address.trim()) newErrors.address = "Address is required."
    if (!expiryDate) newErrors.expiryDate = "Expiry date is required."
    if (!amount) newErrors.amount = "Amount is required."
    else if (isNaN(Number(amount)) || Number(amount) <= 0)
      newErrors.amount = "Enter a valid positive amount."
    if (!planning.trim()) newErrors.planning = "Plan is required."
    if (!selectedTemplate) newErrors.selectedTemplate = "Please select a template."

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
          expire_date: expiryDate ? format(expiryDate, "yyyy-MM-dd") : "",
          amount: Number(amount),
          template: Number(selectedTemplate),
          planning,
          password,
          frontend_domain: frontendDomain,
        },
      },
      {
        onSuccess: (response) => {

          const org = response.data.organization
          const user = response.data.user

          onSave({
            ...client,
            name: org.name,
            is_active: org.is_active,
            status: org.is_active ? "active" : "inactive",
            expire_date: org.expire_date,
            expiryDate: org.expire_date,
            amount: org.amount,
            planning: org.planning,
            template: org.template,
            full_name: user.full_name,
            phone_number: user.phone,
            email: user.email,
            password: user.password,
            frontend_domain: org.frontend_domain,
            location: user.address,
          })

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
              toast.error(message)
            }
          } else {
            toast.error("Failed to update client.")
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
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-gray-400 hover:text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-0 focus-visible:ring-0 border-0 shadow-none"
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
                value={fullName}
                onChange={(e) => { setFullName(e.target.value); clearFieldError("fullName") }}
                className={inputClass("fullName")}
              />
              <FieldError message={errors.fullName} />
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
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "")
                  setPhone(digits)
                  clearFieldError("phone")
                }}
                placeholder="9800000000"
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

            {/* Password */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">
                Password{" "}
                <span className="text-gray-400 font-normal"></span>
              </Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); clearFieldError("password") }}
                  placeholder="changed password"
                  className={`${inputClass("password")} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <FieldError message={errors.password} />
            </div>

            {/* Frontend Domain */}
            <div className="space-y-1.5 relative">
              <Label className="text-sm font-medium text-gray-700">
                Frontend Domain <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  type="text"
                  value={frontendDomain}
                  onChange={(e) => {
                    setFrontendDomain(e.target.value.toLowerCase().replace(/\s+/g, ""))
                    clearFieldError("frontendDomain")
                    setShowDomainSuggestions(true)
                  }}
                  onFocus={() => setShowDomainSuggestions(true)}
                  onBlur={() => {
                    // slight delay so a click on a suggestion registers before we hide the list
                    setTimeout(() => setShowDomainSuggestions(false), 150)
                  }}
                  placeholder="e.g., myhotel or https://myhotel.com"
                  autoComplete="off"
                  className={`${inputClass("frontendDomain")} pl-10`}
                />
              </div>
              <FieldError message={errors.frontendDomain} />

              {showDomainSuggestions && (
                <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                  {domainBaseName ? (
                    <>
                      <div className="px-3 py-1.5 text-[11px] text-gray-400 tracking-wide border-b border-gray-50">
                        Suggestions for &quot;{domainBaseName}&quot;
                      </div>
                      {DOMAIN_ENVIRONMENTS.map((env) => {
                        const Icon = env.icon
                        const url = `${env.protocol}${domainBaseName}${env.suffix}`
                        return (
                          <button
                            key={env.key}
                            type="button"
                            // prevent the input's onBlur from firing before the click is registered
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setFrontendDomain(url)
                              clearFieldError("frontendDomain")
                              setShowDomainSuggestions(false)
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 text-left hover:bg-gray-50 transition-colors"
                          >
                            <Icon className="size-3.5 text-primary-6 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-gray-700">{env.label}</div>
                              <div className="text-xs text-gray-400 truncate">{url}</div>
                            </div>
                          </button>
                        )
                      })}
                    </>
                  ) : (
                    <div className="px-3 py-2.5 text-xs text-gray-400">
                      Start typing a name (e.g. &quot;myhotel&quot;) to see suggested domains.
                    </div>
                  )}
                </div>
              )}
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
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full h-10 justify-start text-left font-normal border-gray-200 hover:bg-white px-3",
                      !expiryDate && "text-gray-400",
                      errors.expiryDate && "border-red-400"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-gray-400" />
                    {expiryDate
                      ? format(expiryDate, "MMM d, yyyy")
                      : <span>Select expiry date</span>
                    }
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={expiryDate}
                    onSelect={(date) => {
                      setExpiryDate(date)
                      clearFieldError("expiryDate")
                    }}
                    captionLayout="dropdown"
                    startMonth={new Date(2020, 0)}
                    endMonth={new Date(2050, 11)}
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0))
                    }
                  />
                </PopoverContent>
              </Popover>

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
                Template <span className="text-red-500">*</span>
              </Label>
              <Select
                value={selectedTemplate}
                onValueChange={(val) => {
                  setSelectedTemplate(val)
                  clearFieldError("selectedTemplate")
                }}
              >
                <SelectTrigger
                  className={`h-10 border-gray-200 ${errors.selectedTemplate
                    ? "border-red-400 focus-visible:ring-red-300"
                    : ""
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <Layout className="size-4 text-gray-400" />
                    <SelectValue placeholder="Select a template" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {templates?.results?.map((template: any) => (
                    <SelectItem key={template.id} value={String(template.id)}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError message={errors.selectedTemplate} />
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