"use client";

import { Download } from "lucide-react";
import { useState, useEffect } from "react";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
// import WelcomeBackModal from "./welcome-back-modal";
import DateRangePage from "../super-admin-date-range";
import { StatCards } from "@/components/super-admin/dashboard/stat-cards";
import { CreatePasswordModal } from "@/components/super-admin/staff/create-password-modal";
import {
  AreaChartSection,
  BarChartSection,
} from "@/components/super-admin/dashboard/super-admin-chart-section";
import { showAppToast } from "@/components/common/toaster";
import { useDashboardStats } from "@/hooks/super-admin/dashboard/stats";

export default function DashboardPage() {
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [dateRange, setDateRange] = useState("today");

  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Hello");
  const [adminName, setAdminName] = useState("Admin");

  const user = useAppSelector((state) => state.authentication.user);
  const { data: dashboardStats } = useDashboardStats();

  useEffect(() => {
    setMounted(true);

    // Greeting
    const hour = new Date().getHours();

    const greetingText =
      hour < 12
        ? "Good Morning"
        : hour < 18
        ? "Good Afternoon"
        : "Good Evening";

    setGreeting(greetingText);

    // Admin Name
    setAdminName(user?.full_name || user?.username || "Admin");

    // URL params
    const params = new URLSearchParams(window.location.search);

    if (params.get("createPassword") === "true") {
      setShowCreatePassword(true);
    }

    // Welcome modal
    if (!sessionStorage.getItem("welcomed")) {
      setShowWelcome(true);
      sessionStorage.setItem("welcomed", "true");
    }
  }, [user]);

  const handleExport = () => {
    const apiData = dashboardStats?.data;

    if (!apiData) {
      showAppToast({
        title: "No Data",
        subtitle: "Dashboard data is not available",
      });
      return;
    }

    const dateLabel =
      dateRange === "today"
        ? "Today"
        : dateRange === "week"
        ? "This Week"
        : dateRange === "month"
        ? "This Month"
        : "This Year";

    const exportData = [
      ["Dashboard Report - " + dateLabel],
      [],
      ["Metric", "Value", "Change"],
      [
        "Total Revenue",
        `Rs ${apiData.total_revenue.today.toFixed(2)}`,
        `${apiData.total_revenue.change_pct}%`,
      ],
      [
        "Total Users",
        apiData.total_users.today,
        `${apiData.total_users.change_pct}%`,
      ],
      [
        "Active Users",
        apiData.active_users.today,
        `${apiData.active_users.change_pct}%`,
      ],
      [
        "Expired Users",
        apiData.expired_users.today,
        `${apiData.expired_users.change_pct}%`,
      ],
      [],
      ["Export Date", new Date().toLocaleString()],
    ];

    const csv = exportData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `dashboard-report-${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showAppToast({
      title: "Export Successful",
      subtitle: `Dashboard report for ${dateLabel} has been exported`,
    });
  };

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <div className="flex-1 overflow-y-auto space-y-6 bg-gray-50/50">
      <CreatePasswordModal
        open={showCreatePassword}
        setOpen={setShowCreatePassword}
      />

      {/* <WelcomeBackModal
        open={showWelcome}
        setOpen={setShowWelcome}
        userName={adminName}
      /> */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-neutral-11">
            {greeting}, {adminName}
          </h1>
        </div>

        <div className="flex items-center px-2 gap-2 rounded-md">
          <DateRangePage value={dateRange} onChange={setDateRange} />

          <Button
            onClick={handleExport}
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