import type { ReactNode } from "react"

import ClientDashboardShell from "@/components/client/client-dashboard-shell"

export default function ClientLayout({ children }: { children: ReactNode }) {
	return <ClientDashboardShell>{children}</ClientDashboardShell>
}
