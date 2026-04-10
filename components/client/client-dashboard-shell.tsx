import type { ReactNode } from "react"

import ClientHeader from "@/components/client/client-header"
import ClientSidebar from "@/components/client/client-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

type ClientDashboardShellProps = {
  children: ReactNode
}

export default function ClientDashboardShell({ children }: ClientDashboardShellProps) {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <ClientSidebar />
        <SidebarInset className="min-h-svh overflow-x-hidden bg-neutral-3">
          <ClientHeader />
          <main className="flex-1 p-3 sm:p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
