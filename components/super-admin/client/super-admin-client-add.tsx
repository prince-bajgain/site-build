"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, User, Globe, Shield, Layout, Phone, Lock, MapPin, DollarSignIcon, CalendarIcon, Eye, EyeOff, Rocket, FlaskConical, Terminal, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useGetTemplates } from "@/hooks/super-admin/template"
import { useCreateClient } from "@/hooks/super-admin/client"
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { toast } from "sonner"

type FieldErrors = {
  clientName?: string
  frontendDomain?: string
  expiryDate?: string
  selectedTemplate?: string
  amount?: string
  plan?: string
  fullName?: string
  email?: string
  phone?: string
  password?: string
  location?: string
  address?: string
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-red-500 mt-1">{message}</p>
}

// Domain suggestion config 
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

// Plan options — the field still accepts free text, these are just quick picks
const PLAN_OPTIONS = ["Basic", "Standard", "Premium"]

export default function SuperAdminClientAdd() {
  const router = useRouter()
  const { data: templates } = useGetTemplates()
  const { mutate: createClient, isPending } = useCreateClient()

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  // Client State
  const [clientName, setClientName] = useState("")
  const [frontendDomain, setFrontendDomain] = useState("")
  const [expiryDate, setExpiryDate] = useState<Date | undefined>();
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [showDomainSuggestions, setShowDomainSuggestions] = useState(false)


  // Admin User State
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [location, setLocation] = useState("")
  const [address, setAddress] = useState("")
  const [amount, setAmount] = useState("")
  const [plan, setPlan] = useState("")
  const [showPlanSuggestions, setShowPlanSuggestions] = useState(false)

  const [showPassword, setShowPassword] = useState(false);

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const isValidPhone = (value: string) => {
    const digits = value.replace(/\D/g, "")
    //international numbers are 7–15 digits total
    return /^\d{7,15}$/.test(digits)
  }

  const domainBaseName = extractDomainBaseName(frontendDomain)

  const filteredPlanOptions = PLAN_OPTIONS.filter((option) =>
    option.toLowerCase().includes(plan.trim().toLowerCase())
  )

  const validate = (): boolean => {
    const newErrors: FieldErrors = {}

    if (!clientName.trim()) newErrors.clientName = "Client name is required."

    if (!frontendDomain.trim()) {
      newErrors.frontendDomain = "Frontend domain is required."
    } else if (!/^https?:\/\/.+/.test(frontendDomain)) {
      newErrors.frontendDomain = "Enter a valid URL starting with http:// or https://."
    }

    if (!expiryDate) newErrors.expiryDate = "Expiry date is required."

    if (!selectedTemplate) newErrors.selectedTemplate = "Please select a template."

    if (!amount) {
      newErrors.amount = "Amount is required."
    } else if (isNaN(Number(amount)) || Number(amount) <= 0) {
      newErrors.amount = "Enter a valid positive amount."
    }

    if (!plan.trim()) newErrors.plan = "Plan is required."

    if (!fullName.trim()) newErrors.fullName = "Full name is required."


    if (!email.trim()) {
      newErrors.email = "Email is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address."
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required."
    } else if (!isValidPhone(phone)) {
      newErrors.phone = "Enter a valid phone number (7 to 15 digits)."
    }

    if (!password) {
      newErrors.password = "Password is required."
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters."
    }

    if (!location.trim()) newErrors.location = "Location is required."
    if (!address.trim()) newErrors.address = "Address is required."

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)

    const payload = {
      name: clientName.trim(),
      frontend_domain: frontendDomain.trim(),
      expire_date: expiryDate ? format(expiryDate, "yyyy-MM-dd") : "",
      template: Number(selectedTemplate),
      is_active: true,
      has_complete_info: false,
      logo: null,
      amount: Number(amount),
      plan: plan.trim(),

      full_name: fullName.trim(),
      email: email.trim(),
      phone_number: phone.trim(),
      password,
      location: location.trim(),
      address: address.trim(),
      purchaseDate: expiryDate ? format(expiryDate, "yyyy-MM-dd") : "",
      user: 1,
    }

    createClient(payload, {
      onSuccess: () => {
        setLoading(false)
        toast.success(`Client ${clientName} has been successfully created.`)

        router.push("/superadmin/clients")
      },

      onError: (error: any) => {
        setLoading(false)

        const data = error?.response?.data

        if (data && typeof data === "object") {
          const serverErrors: FieldErrors = {}

          if (data.email) serverErrors.email = "Email is already registered."
          if (data.frontend_domain) serverErrors.frontendDomain = "Frontend domain already exists."
          if (data.password) serverErrors.password = "Password must be at least 8 characters."
          if (data.phone || data.phone_number)
            serverErrors.phone = "Phone number is invalid or already exists."
          if (data.full_name) serverErrors.fullName = "Full name is atleast 5 characters."
          if (data.email) serverErrors.email = "Email is invalid."
          if (data.phone_number) serverErrors.phone = "Phone number is invalid."
          if (data.password) serverErrors.password = "Password is invalid."
          if (data.location) serverErrors.location = "Location is invalid."
          if (data.address) serverErrors.address = "Address is invalid."
          if (data.expire_date) serverErrors.expiryDate = "expire date is invalid."
          if (data.amount) serverErrors.amount = "Amount is invalid."
          if (data.plan) serverErrors.plan = "Plan is invalid."
          if (data.template) serverErrors.selectedTemplate = "Template is invalid."


          if (Object.keys(serverErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...serverErrors }))
          } else {
            const message = Object.values(data).flat().join(", ")
            // showAppToast({ title: "Error", subtitle: message })
            toast.error(message)
          }
        } else {
          // showAppToast({ title: "Error", subtitle: "Failed to create client." })
          toast.error("Failed to create client.")
        }
      },
    })
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4" noValidate>

        {/* Organization Information */}
        <div className="bg-white p-6 rounded-sm border border-gray-100 space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
            <Shield className="size-4 text-primary-6" />
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
              Organization Details
            </h2>
          </div>

          {/* Client Name */}
          <div className="space-y-1.5">
            <Label>Client / Hotel Name <span className="text-red-500">*</span></Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                value={clientName}
                onChange={(e) => { setClientName(e.target.value); clearFieldError("clientName") }}
                placeholder="e.g., The Grand Hotel"
                className={`pl-10 h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all ${errors.clientName ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.clientName} />
          </div>

          {/* Frontend Domain */}
          <div className="space-y-1.5 relative">
            <Label>Frontend Domain <span className="text-red-500">*</span></Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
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
                className={`pl-10 h-11 bg-gray-50/30 border-gray-200 ${errors.frontendDomain ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.frontendDomain} />

            {showDomainSuggestions && (
              <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                {domainBaseName ? (
                  <>
                    <div className="px-3 py-1.5 text-[11px] text-gray-400  tracking-wide border-b border-gray-50">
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

          {/* Expiry Date */}
          <div className="space-y-1.5">
            <Label>Expiry Date <span className="text-red-500">*</span></Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-11  justify-start text-left font-normal bg-gray-50/30 border-gray-200 hover:bg-white transition-all px-3",
                    !expiryDate && "text-gray-400",
                    errors.expiryDate && "border-red-400"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-gray-400" />
                  {expiryDate ? format(expiryDate, "MMM d, yyyy") : <span>Select expiry date</span>}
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


          {/* Template */}
          <div className="space-y-1.5">
            <Label>Assign Template <span className="text-red-500">*</span></Label>
            <Select
              value={selectedTemplate}
              onValueChange={(val) => { setSelectedTemplate(val); clearFieldError("selectedTemplate") }}
            >
              <SelectTrigger className={`h-11 bg-gray-50/30 border-gray-200 ${errors.selectedTemplate ? "border-red-400 focus-visible:ring-red-300" : ""}`}>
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

          {/* Amount */}
          <div className="space-y-1.5">
            <Label>Amount <span className="text-red-500">*</span></Label>
            <div className="relative">
              <DollarSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="number"
                value={amount}
                onChange={(e) => { setAmount(e.target.value); clearFieldError("amount") }}
                placeholder="Enter amount"
                className={`pl-10 h-11 bg-gray-50/30 border-gray-200 ${errors.amount ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.amount} />
          </div>

          {/* Plan — dropdown with quick picks, but still a free-text field */}
          <div className="space-y-1.5 relative">
            <Label>Plan <span className="text-red-500">*</span></Label>
            <div className="relative">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="text"
                value={plan}
                onChange={(e) => {
                  setPlan(e.target.value)
                  clearFieldError("plan")
                  setShowPlanSuggestions(true)
                }}
                onFocus={() => setShowPlanSuggestions(true)}
                onBlur={() => {
                  setTimeout(() => setShowPlanSuggestions(false), 150)
                }}
                placeholder="Select or type a plan (e.g., Basic)"
                autoComplete="off"
                className={`pl-10 pr-9 h-11 bg-gray-50/30 border-gray-200 ${errors.plan ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
              <button
                type="button"
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowPlanSuggestions((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ChevronDown className="size-4" />
              </button>
            </div>
            <FieldError message={errors.plan} />

            {showPlanSuggestions && (
              <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                {
                  filteredPlanOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      // prevent the input's onBlur from firing before the click is registered
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setPlan(option)
                        clearFieldError("plan")
                        setShowPlanSuggestions(false)
                      }}
                      className="w-full flex items-center px-3 py-2 text-left text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {option}
                    </button>
                  ))
                }
              </div>
            )}
          </div>
        </div>

        {/* Admin User */}
        <div className="bg-white p-6 rounded-sm border border-gray-100 space-y-5 flex flex-col">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
            <User className="size-4 text-primary-6" />
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
              Primary Admin User
            </h2>
          </div>

          {/* Full Name */}
          <div className="space-y-1.5">
            <Label>Full Name <span className="text-red-500">*</span></Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => { setFullName(e.target.value); clearFieldError("fullName") }}
                className={`pl-10 ${errors.fullName ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.fullName} />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label>Email <span className="text-red-500">*</span></Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearFieldError("email") }}
                placeholder="admin@example.com"
                className={`pl-10 ${errors.email ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.email} />
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label>Phone <span className="text-red-500">*</span></Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="e.g., 9800000000"
                value={phone}
                autoComplete="off"
                inputMode="numeric"
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "")
                  setPhone(digits)
                  clearFieldError("phone")
                }}
                className={`pl-10 ${errors.phone ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.phone} />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label>Password <span className="text-red-500">*</span></Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="Enter password"
                type={showPassword ? "text" : "password"}
                value={password}
                autoComplete="new-password"
                onChange={(e) => { setPassword(e.target.value); clearFieldError("password") }}
                className={`pl-10 pr-10 ${errors.password ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <FieldError message={errors.password} />
          </div>

          {/* location */}
          <div className="space-y-1.5">
            <Label>location <span className="text-red-500">*</span></Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="123 Main Street"
                value={location}
                onChange={(e) => { setLocation(e.target.value); clearFieldError("location") }}
                className={`pl-10 ${errors.location ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.location} />
          </div>


          {/* address */}
          <div className="space-y-1.5">
            <Label>address <span className="text-red-500">*</span></Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                placeholder="123 Main Street"
                value={address}
                onChange={(e) => { setAddress(e.target.value); clearFieldError("address") }}
                className={`pl-10 ${errors.address ? "border-red-400 focus-visible:ring-red-300" : ""}`}
              />
            </div>
            <FieldError message={errors.address} />
          </div>
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
            Discard
          </Button>
          <Button
            type="submit"
            className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7"
            disabled={loading || isPending}
          >
            {loading ? "Creating..." : "Create Client"}
          </Button>
        </div>
      </form>
    </div>
  )
}