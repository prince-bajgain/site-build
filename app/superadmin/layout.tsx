import type { ReactNode } from "react"

import SuperAdminDashboardShell from "@/components/super-admin/super-admin-dashboard-shell"

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return <SuperAdminDashboardShell>{children}</SuperAdminDashboardShell>
}
