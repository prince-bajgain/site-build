import type { ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import BrokerSidebar from "./broker-sidebar";
import BrokerHeader from "./broker-header";

type BrokerDashboardShellProps = {
  children: ReactNode;
};

export default function BrokerDashboardShell({
  children,
}: BrokerDashboardShellProps) {
  return (
    <TooltipProvider>
      {/* <SidebarProvider defaultOpen> */}
      <SidebarProvider
        style={{ "--sidebar-width-icon": "60px" } as React.CSSProperties}
      >
        <BrokerSidebar />
        <SidebarInset className="min-h-svh bg-neutral-2">
          <BrokerHeader />
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
