"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar, ChevronLeft, Layout, Mail, User, Globe, Shield } from "lucide-react"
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


export default function SuperAdminClientAdd() {
  const router = useRouter()
  const { data: templates } = useGetTemplates()
  const [loading, setLoading] = useState(false)

  // Client State
  const [clientName, setClientName] = useState("")
  const [subdomain, setSubdomain] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState("")

  // User State
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Mocking the data structure from the user request JSON
    const payload = {
      client: {
        name: clientName,
        schema_name: subdomain,
        expire_date: expiryDate,
        template: selectedTemplate,
        is_active: true,
      },
      user: {
        username: subdomain,
        full_name: fullName,
        email: email,
        user_type: "org",
      },
      domain: {
        domain: `${subdomain}.localhost`,
      }
    }

    console.log("Submitting Client Data:", payload)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      showAppToast({
        title: "Client Created",
        subtitle: `Client ${clientName} has been successfully created.`,
      })
      router.push("/superadmin/clients")
    }, 1500)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">
      {/* Header & Back Button */}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Organization Information */}
        <div className="bg-white p-6 rounded-xl border border-gray-100  space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
            <Shield className="size-4 text-primary-6" />
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">Organization Details</h2>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="clientName" className="text-sm font-medium text-gray-700">Client / Hotel Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                id="clientName"
                placeholder="e.g. Hotel Everest"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="pl-10 h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="subdomain" className="text-sm font-medium text-gray-700">Subdomain / Username</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <div className="flex items-center">
                <Input
                  id="subdomain"
                  placeholder="hoteleveryest"
                  value={subdomain}
                  onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/\s+/g, ""))}
                  className="pl-10 h-11 bg-gray-50/30 border-gray-200 rounded-r-none focus:bg-white transition-all"
                  required
                />
                <div className="h-11 px-3 flex items-center bg-gray-100 border border-l-0 border-gray-200 rounded-r-md text-xs font-medium text-gray-500">
                  .localhost
                </div>
              </div>
            </div>
            <p className="text-[11px] text-gray-400">This will be used for the schema and default domain.</p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="expiryDate" className="text-sm font-medium text-gray-700">Expiry Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                id="expiryDate"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="pl-10 h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Assign Template
            </Label>

            <Select value={selectedTemplate} onValueChange={setSelectedTemplate} required>
              <SelectTrigger className="h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all">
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
        </div>

        {/* Admin User Information */}
        <div className="bg-white p-6 rounded-sm border border-gray-100  space-y-5 flex flex-col">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50">
            <User className="size-4 text-primary-6" />
            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">Primary Admin User</h2>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</Label>
            <Input
              id="fullName"
              placeholder="e.g. Bibeka Thapa"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="admin@hotel.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 bg-gray-50/30 border-gray-200 focus:bg-white transition-all"
                required
              />
            </div>
          </div>

          <div className="flex-1 min-h-[50px] flex items-center">
            <div className="p-4 rounded-sm bg-primary-50 border border-primary-100 flex items-start gap-3 mt-4">
              <Shield className="size-5 text-primary-6 shrink-0 mt-0.5" />
              <p className="text-xs text-primary-7 leading-relaxed">
                By creating this client, an admin user and a default domain will be automatically provisioned.
                The user type will be set to <strong>"Organization"</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="md:col-span-2 flex items-center justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            className="h-11 px-8 rounded-sm border-gray-200 text-gray-700 hover:bg-gray-50 transition-all font-medium"
            onClick={() => router.back()}
            disabled={loading}
          >
            Discard
          </Button>
          <Button
            type="submit"
            className="h-11 px-10 rounded-sm bg-primary-6 hover:bg-primary-7 text-white shadow-lg shadow-primary-100 transition-all font-semibold disabled:opacity-70"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="size-4 border-2 border-white/30 border-t-white rounded-sm animate-spin" />
                <span>Creating...</span>
              </div>
            ) : (
              "Create Client"
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}