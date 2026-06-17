import { Download } from "lucide-react"
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button"
import { useAppSelector } from "@/store/hooks";
import { DateFilterDropdown } from "../../common/date-filter-dropdown"
import DashboardPrintLayout from "@/components/printer-layout/dashboard-print-layout";
import { useReactToPrint } from "react-to-print";
import { DashboardMetric } from "@/lib/client/dashboard.data";

type DashboardTopBarProps = {
  metrics?: DashboardMetric[],
  isLoading?: boolean,
}

export function DashboardTopBar({metrics,isLoading}: DashboardTopBarProps) {
  const user = useAppSelector((state) => state.authentication.user);
  const [greeting, setGreeting] = useState("Hello");
  const [userName, setUserName] = useState("Client");
  
  useEffect(() => {
    const hour = new Date().getHours();

    const greetingText =
      hour < 12
        ? "Good Morning"
        : hour < 18
        ? "Good Afternoon"
        : "Good Evening";

    setGreeting(greetingText);

    setUserName(user?.full_name || user?.username || "Client");
  }, [user]);
   
  const printRef = useRef<HTMLDivElement | null>(null);
  const handlePrint = useReactToPrint({
      contentRef: printRef,
      documentTitle: user && "user" in user && typeof (user as any).user !== "number"
          ? `Dashboard-${(user as any).user.full_name}-${new Date().toLocaleDateString()}`
          : `Dashboard-${user?.id ?? ""}-${new Date().toLocaleDateString()}`,
  });

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">{greeting}, {userName}</h1>

      <div className="flex items-center gap-2">
        <DateFilterDropdown />

        <Button className="h-9 shrink-0 rounded-none px-4 text-sm font-medium" onClick={handlePrint}>
          <Download className="size-4" />
          Export
        </Button>
      </div>
      {/* Printable layout */}
      <div style={{ display: "none" }}>
          <div ref={printRef}>
              <DashboardPrintLayout metrics={metrics} isLoading={isLoading}/>
          </div>
      </div>
    </div>
  )
}
