"use client";

import { Download } from "lucide-react";
import { useState, useEffect } from "react";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { StatCards } from "@/components/super-admin/dashboard/stat-cards";
import { CreatePasswordModal } from "@/components/super-admin/staff/create-password-modal";
import {
  AreaChartSection,
  BarChartSection,
} from "@/components/super-admin/dashboard/super-admin-chart-section";
import { useClientGraph } from "@/hooks/super-admin/dashboard/client_graph";
import { useRevenueGraph } from "@/hooks/super-admin/dashboard/reveune_graph";
import { useDashboardStats } from "@/hooks/super-admin/dashboard/stats";
import { exportToXlsx } from "@/utils/export-xlsx";

type DateRangeValue = "today" | "week" | "month" | "year";
type GraphType = "week" | "month" | "year";

const toGraphType = (value: DateRangeValue): GraphType =>
  value === "today" ? "week" : value;

export default function DashboardPage() {
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Hello");
  const [adminName, setAdminName] = useState("Admin");
  const [dateRange, setDateRange] = useState<DateRangeValue>("week");

  const user = useAppSelector((state) => state.authentication.user);
  const { data: clientGraph } = useClientGraph(toGraphType(dateRange));
  const { data: revenueData } = useRevenueGraph(toGraphType(dateRange));
  const { data: dashboardStats } = useDashboardStats();

  useEffect(() => {
    setMounted(true);
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening");
    setAdminName(user?.full_name || user?.username || "Admin");

    const params = new URLSearchParams(window.location.search);
    if (params.get("createPassword") === "true") setShowCreatePassword(true);
  }, [user]);

  const handleDashboardExport = () => {
    const apiData = dashboardStats;

    exportToXlsx("dashboard-export", [
      {
        sheetName: "Summary",
        rows: apiData
          ? [
            {
              Metric: "Revenue (Today)",
              Value: apiData.total_revenue.total,
              "Change (%)": apiData.total_revenue.change_pct,
            },
            {
              Metric: "Total Users",
              Value: apiData.total_users.total,
              "Change (%)": apiData.total_users.change_pct,
            },
            {
              Metric: "Active Users",
              Value: apiData.active_users.total,
              "Change (%)": apiData.active_users.change_pct,
            },
            {
              Metric: "Expired Users",
              Value: apiData.expired_users.total,
              "Change (%)": apiData.expired_users.change_pct,
            },
          ]
          : [],
      },

      {
        sheetName: "New Clients",
        rows: (clientGraph ?? []).map((item) => ({
          Date: item.date,
          "Client Count": item.count,
        })),
      },

      {
        sheetName: "Revenue Trend",
        rows: (revenueData ?? []).map((item) => ({
          Date: item.date,
          "Total Revenue (Rs)": item.total_revenue,
        })),
      },
    ]);
  };

  if (!mounted) return null;

  return (
    <div className="flex-1 overflow-y-auto space-y-6 bg-gray-50/50">
      <CreatePasswordModal open={showCreatePassword} setOpen={setShowCreatePassword} />

      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold text-neutral-11">
          {greeting}, {adminName}
        </h1>
        <div className="flex items-center px-2 gap-2 rounded-md">
          <Button
            onClick={handleDashboardExport}
            className="h-9 px-3 text-sm bg-primary-6 hover:bg-primary-7 transition-colors duration-200 text-white rounded-sm border-0 shadow-none flex items-center gap-2 cursor-pointer"
          >
            <Download className="size-4" />
            Export
          </Button>
        </div>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AreaChartSection />
        <BarChartSection />
      </div>
    </div>
  );
}