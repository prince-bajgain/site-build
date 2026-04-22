"use client"

import type { ReactNode } from "react"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAppSelector } from "@/store/hooks"

import ClientHeader from "@/components/client/client-header"
import ClientSidebar from "@/components/client/client-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

type ClientDashboardShellProps = {
  children: ReactNode
}

export default function ClientDashboardShell({ children }: ClientDashboardShellProps) {
  const [isMounted, setIsMounted] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const user = useAppSelector((state) => state.auth.user)
  const accessToken = useAppSelector((state) => state.auth.accessToken)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    if (!accessToken) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`)
    }
  }, [accessToken, isMounted, pathname, router])

  const isHydratingUser = Boolean(accessToken && !user)

  if (!isMounted || !accessToken || isHydratingUser) {
    return null
  }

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
