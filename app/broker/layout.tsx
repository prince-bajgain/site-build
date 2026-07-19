import BrokerDashboardShell from "@/components/broker/broker-dashboard-shell"
import type { ReactNode } from "react"


export default function ClientLayout({ children }: { children: ReactNode }) {
    return <BrokerDashboardShell>{children}</BrokerDashboardShell>
}
