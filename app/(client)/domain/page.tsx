"use client"

import { useAppSelector } from "@/store/hooks"
import { Globe, Link as LinkIcon, Building, Database } from "lucide-react"

export default function DomainPage() {
  const { user, backendDomain } = useAppSelector((state) => state.authentication)

  const organization = user?.organization
  const backendDomainValue = backendDomain || "Not configured"
  const frontendDomainValue = organization?.frontend_domain || "Not configured"

  return (
    <div className="space-y-6">
      <div className="rounded-none border border-border bg-background p-6">
        <h1 className="text-2xl font-semibold text-foreground">Domain Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your organization's primary domain and frontend links.
        </p>

        <div className="mt-6 space-y-6">
          {/* Organization Info */}
          <div className="flex items-start gap-4 rounded-md border border-border p-4 bg-neutral-1/30">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Building className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">Organization</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {organization?.name || "N/A"}
              </p>
              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="h-4 w-4" />
                <span>Schema: <span className="font-medium text-foreground">{organization?.schema_name || "N/A"}</span></span>
              </div>
            </div>
          </div>

          {/* Backend Domain */}
          <div className="flex items-start gap-4 rounded-md border border-border p-4 bg-neutral-1/30">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Globe className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">Primary Backend Domain</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                This is the primary domain used for your backend services.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href={`https://${backendDomainValue}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  {backendDomainValue}
                </a>
              </div>
            </div>
          </div>

          {/* Frontend Domain */}
          <div className="flex items-start gap-4 rounded-md border border-border p-4 bg-neutral-1/30">
            <div className="rounded-full bg-secondary-4/10 p-3 text-secondary-5">
              <LinkIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">Frontend Application URL</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your primary frontend interface is accessible via this URL.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href={frontendDomainValue !== "Not configured" ? frontendDomainValue : undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-secondary-5 hover:underline"
                >
                  {frontendDomainValue}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
