"use client"

import { useAppSelector } from "@/store/hooks"

export default function DomainPage() {
  const currentOrg = useAppSelector((state) => state.currentOrganization)
  const auth = useAppSelector((state) => state.authentication)

  const frontendDomain = currentOrg.frontendDomain || "Not configured"
  const backendDomain = currentOrg.domain || auth.backendDomain || "Not configured"

  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <h1 className="text-2xl font-semibold text-foreground">Domain</h1>
      
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">Frontend Domain</h3>
          <p className="mt-1 text-base text-foreground">{frontendDomain}</p>
        </div>
        
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">Backend Domain</h3>
          <p className="mt-1 text-base text-foreground">{backendDomain}</p>
        </div>
      </div>
    </div>
  )
}

