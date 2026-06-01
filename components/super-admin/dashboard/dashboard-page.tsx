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

export default function DashboardPage() {
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Hello");
  const [adminName, setAdminName] = useState("Admin");

  const user = useAppSelector((state) => state.authentication.user);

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
          <DateRangePage />

          <Button className="h-9 px-3 text-sm bg-primary-6 hover:bg-primary-7 transition-colors duration-200 text-white rounded-sm border-0 shadow-none flex items-center gap-2 cursor-pointer">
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