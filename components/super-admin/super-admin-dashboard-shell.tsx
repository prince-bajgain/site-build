import type { ReactNode } from "react";

import SuperAdminHeader from "@/components/super-admin/super-admin-header";
import SuperAdminSidebar from "@/components/super-admin/super-admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

type SuperAdminDashboardShellProps = {
  children: ReactNode;
};

export default function SuperAdminDashboardShell({
  children,
}: SuperAdminDashboardShellProps) {
  return (
    <TooltipProvider>
      {/* <SidebarProvider defaultOpen> */}
      <SidebarProvider
        style={{ "--sidebar-width-icon": "60px" } as React.CSSProperties}
      >
        <SuperAdminSidebar />
        <SidebarInset className="min-h-svh bg-[#f5f7fb]">
          <SuperAdminHeader />
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
