import type { ReactNode } from "react"

import ClientHeader from "@/components/client/client-header"
import ClientSidebar from "@/components/client/client-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

type ClientDashboardShellProps = {
  children: ReactNode
}

export default function ClientDashboardShell({ children }: ClientDashboardShellProps) {
  return (
    <SidebarProvider defaultOpen>
      <ClientSidebar />
      <SidebarInset className="min-h-svh bg-[#f5f7fb]">
        <ClientHeader />
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
