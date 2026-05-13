"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { usePathname, useRouter } from "next/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import ClientHeader from "@/components/client/client-header";
import ClientSidebar from "@/components/client/client-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

type ClientDashboardShellProps = {
  children: ReactNode;
};

export default function ClientDashboardShell({
  children,
}: ClientDashboardShellProps) {
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.authentication.user);
  const accessToken = useAppSelector(
    (state) => state.authentication.accessToken,
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    if (!accessToken) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [accessToken, isMounted, pathname, router]);

  const isHydratingUser = Boolean(accessToken && !user);

  if (!isMounted || !accessToken || isHydratingUser) {
    return null;
  }

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <ClientSidebar />
        <SidebarInset className="flex h-svh flex-col overflow-hidden bg-neutral-3">
          <ClientHeader />
          <main className="no-scrollbar flex-1 overflow-y-auto p-3 sm:p-6">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
