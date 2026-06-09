"use client"

import { useAppSelector } from "@/store/hooks"
import { Badge } from "@/components/ui/badge"
import { Calendar, CreditCard, Building, Layout, ExternalLink } from "lucide-react"

export default function PlansPage() {
  const { user } = useAppSelector((state) => state.authentication)

  const organization = user?.organization
  const isActive = organization?.is_active
  const template = organization?.template

  return (
    <div className="space-y-6">
      <div className="rounded-none border border-border bg-background p-6">
        <h1 className="text-2xl font-semibold text-foreground">Subscription Plan</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          View your organization's subscription details and current planning.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border bg-muted/40 p-5 sm:flex sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-primary/10 p-2 text-primary">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{organization?.name || "Organization"}</h3>
                <p className="text-sm text-muted-foreground">
                  Schema: <span className="font-medium">{organization?.schema_name || "N/A"}</span>
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0">
              {isActive ? (
                <Badge className="bg-primary-1 text-primary-6 hover:bg-primary-1 border-none px-3 py-1">Active Subscription</Badge>
              ) : (
                <Badge variant="secondary" className="px-3 py-1">Inactive</Badge>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
            <div className="flex items-start gap-4">
               <div className="mt-0.5 text-muted-foreground">
                 <CreditCard className="h-5 w-5" />
               </div>
               <div>
                 <p className="text-sm font-medium text-muted-foreground">Current Plan</p>
                 <p className="mt-1 text-base font-semibold text-foreground">
                   {organization?.planning || "Standard Plan"}
                 </p>
                 <p className="mt-1 text-sm text-muted-foreground">
                   Amount: <span className="font-medium text-foreground">Rs. {organization?.amount || 0}</span>
                 </p>
               </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="mt-0.5 text-muted-foreground">
                 <Calendar className="h-5 w-5" />
               </div>
               <div>
                 <p className="text-sm font-medium text-muted-foreground">Expiration Date</p>
                 <p className="mt-1 text-base font-semibold text-foreground">
                   {organization?.expire_date ? new Date(organization.expire_date).toLocaleDateString() : "N/A"}
                 </p>
                 <p className="mt-1 text-sm text-muted-foreground">
                   Valid through end of term.
                 </p>
               </div>
            </div>

            {template && (
              <div className="flex items-start gap-4">
                <div className="mt-0.5 text-muted-foreground">
                  <Layout className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Template</p>
                  <p className="mt-1 text-base font-semibold text-foreground">
                    {template.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Version: <span className="font-medium text-foreground">{template.version}</span>
                  </p>
                  {template.demo_url && (
                    <a
                      href={template.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View Demo
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

