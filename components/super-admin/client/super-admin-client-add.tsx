"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Mail, User, Globe, Shield, Layout, Phone, Lock, MapPin, Currency, DollarSignIcon } from "lucide-react"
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
import { showAppToast } from "@/components/common/toaster"
import { useGetTemplates } from "@/hooks/super-admin/template"
import { useCreateClient } from "@/hooks/super-admin/client"

export default function SuperAdminClientAdd() {
  const router = useRouter()
  const { data: templates } = useGetTemplates()
  console.log(templates)
  const { mutate: createClient, isPending } = useCreateClient()

  const [loading, setLoading] = useState(false)

  // Client State
  const [clientName, setClientName] = useState("")
  const [frontendDomain, setFrontendDomain] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("")

  // Admin User State
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [address, setAddress] = useState("")
  const [location, setLocation] = useState("")
  const [amount, setAmount] = useState("")
  const [plan, setPlan] = useState("")

  const buildSchemaName = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedTemplate) {
      showAppToast({
        title: "Missing Template",
        subtitle: "Please select a template.",
      })
      return
    }

    setLoading(true)

    const payload = {
      name: clientName,
      frontend_domain: frontendDomain,
      expire_date: expiryDate,
      template: Number(selectedTemplate),
      is_active: true,
      has_complete_info: false,
      logo: null,
      amount: Number(amount),
      plan: plan,


      full_name: fullName,
      email: email,
      phone_number: phone,
      password: password,
      address: address,
      location: location,
      purchaseDate: expiryDate,
      expiryDate: expiryDate,
      user: 1,
    }

    createClient(payload, {
      onSuccess: () => {
        setLoading(false)

        showAppToast({
          title: "Client Created",
          subtitle: `Client ${clientName} has been successfully created.`,
        })

        router.push("/superadmin/clients")
      },

      onError: (error: any) => {
        setLoading(false)

        const data = error?.response?.data

        let message = "Failed to create client."

        if (data && typeof data === "object") {
          const messages: string[] = []

          if (data.email) {
            messages.push("Email is already registered.")
          }

          if (data.frontend_domain) {
            messages.push("Frontend domain already exists.")
          }

          if (data.password) {
            messages.push("Password must be at least 8 characters.")
          }

          if (data.phone || data.phone_number) {
            messages.push("Phone number is invalid or already exists.")
          }

          // fallback (if any other unexpected error fields)
          if (messages.length === 0) {
            message = Object.values(data).flat().join(", ")
          } else {
            message = messages.join(" ")
          }
        }

        showAppToast({
          title: "Validation Error",
          subtitle: message,
        })
      }
    })
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Organization Information */}
        <div className="bg-white p-6 rounded-sm border border-gray-100 space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
            <Shield className="size-4 text-primary-6" />
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
              Organization Details
            </h2>
          </div>

          <div className="space-y-1.5">
            <Label>Client / Hotel Name <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., The Grand Hotel"
                className="pl-10 h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Frontend Domain  <span className="text-red-500">*</span> </Label>
            <div className="relative flex items-center">
              <Globe className="absolute left-3 size-4 text-gray-400" />
              <Input
                value={frontendDomain}
                onChange={(e) =>
                  setFrontendDomain(e.target.value.toLowerCase().replace(/\s+/g, ""))
                }
                placeholder="https://myhotel.com"
                className="pl-10 h-11 bg-gray-50/30 border-gray-200 rounded-r-none"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Expiry Date  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                placeholder="Select expiry date"
                className="pl-10 h-11 bg-gray-50/30 border-gray-200"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Assign Template  <span className="text-red-500">*</span> </Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="h-11 bg-gray-50/30 border-gray-200">
                <div className="flex items-center gap-2">
                  <Layout className="size-4 text-gray-400" />
                  <SelectValue placeholder="Select a template" />
                </div>
              </SelectTrigger>

              <SelectContent>
                {templates?.map((template: any) => (
                  <SelectItem key={template.id} value={String(template.id)}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label>Amount  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <DollarSignIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="pl-10 h-11 bg-gray-50/30 border-gray-200"
                required
              />
            </div>
          </div>

          {/* plan */}
          <div className="space-y-1.5">
            <Label>Plan  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="text"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                placeholder="Enter plan"
                className="pl-10 h-11 bg-gray-50/30 border-gray-200"
                required
              />
            </div>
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

          <div className="space-y-1.5">
            <Label>Full Name  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} className="pl-10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Email  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Phone <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input placeholder="+977 9800000000" value={phone} onChange={(e) => setPhone(e.target.value)} className="pl-10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Password  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input placeholder="Enter password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Address  <span className="text-red-500">*</span> </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input placeholder="123 Main Street" value={address} onChange={(e) => setAddress(e.target.value)} className="pl-10" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input placeholder="Kathmandu, Nepal" value={location} onChange={(e) => setLocation(e.target.value)} className="pl-10" />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
            Discard
          </Button>

          <Button type="submit" className="h-9 px-4 text-sm cursor-pointer rounded-sm text-neutral-1 whitespace-nowrap bg-primary-6 hover:bg-primary-7" disabled={loading || isPending}>
            {loading ? "Creating..." : "Create Client"}
          </Button>
        </div>
      </form>
    </div>
  )
}