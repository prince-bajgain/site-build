"use client";

import { Download, Users, UserCheck, UserX, Wallet } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { exportToXlsx } from "@/utils/export-xlsx";
import { useBrokerDashboard } from "@/hooks/broker/useBrokerDashboard";

export default function BrokerDashboardPage() {
  const user = useAppSelector((state) => state.authentication.user);

  const { data, isLoading } = useBrokerDashboard();

  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState("Hello");

  useEffect(() => {
    setMounted(true);

    const hour = new Date().getHours();

    setGreeting(
      hour < 12
        ? "Good Morning"
        : hour < 18
        ? "Good Afternoon"
        : "Good Evening"
    );
  }, []);

  if (!mounted) return null;

  const exportDashboard = () => {
    
    if (!data) return;

    exportToXlsx("broker-dashboard", [
      {
        sheetName: "Dashboard",
        rows: [
          {
            "Total Clients": data.total_clients,
            "Active Clients": data.active_clients,
            "Expired Clients": data.expired_clients,
            "Total Revenue": data.total_revenue,
          },
        ],
      },
    ]);
  };

  return (
    <div className="space-y-6 bg-gray-50/60">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold">
          {greeting}, {user?.full_name}
        </h1>

        <Button
          onClick={exportDashboard}
          className="bg-primary-6 hover:bg-primary-7"
        >
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Total Clients"
          value={data?.total_clients}
          icon={<Users className="h-6 w-6" />}
          loading={isLoading}
        />

        <DashboardCard
          title="Active Clients"
          value={data?.active_clients}
          icon={<UserCheck className="h-6 w-6" />}
          loading={isLoading}
        />

        <DashboardCard
          title="Expired Clients"
          value={data?.expired_clients}
          icon={<UserX className="h-6 w-6" />}
          loading={isLoading}
        />

        <DashboardCard
          title="Revenue"
          value={`Rs. ${data?.total_revenue.toLocaleString() ?? 0}`}
          icon={<Wallet className="h-6 w-6" />}
          loading={isLoading}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold">
            Client Overview
          </h2>

          <div className="space-y-4">
            <ProgressItem
              label="Active Clients"
              value={data?.active_clients ?? 0}
              total={data?.total_clients ?? 0}
            />

            <ProgressItem
              label="Expired Clients"
              value={data?.expired_clients ?? 0}
              total={data?.total_clients ?? 0}
            />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">
            Revenue Summary
          </h2>

          <p className="text-4xl font-bold text-primary">
            Rs. {data?.total_revenue.toLocaleString() ?? 0}
          </p>

          <p className="mt-2 text-muted-foreground">
            Total revenue generated from all broker clients.
          </p>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  icon,
  loading,
}: {
  title: string;
  value: string | number | undefined;
  icon: React.ReactNode;
  loading: boolean;
}) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-primary/10 p-3 text-primary">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-bold">
        {loading ? "--" : value}
      </h3>
    </div>
  );
}

function ProgressItem({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const percentage = total === 0 ? 0 : (value / total) * 100;

  return (
    <div>
      <div className="mb-2 flex justify-between">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-2 rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full bg-primary transition-all"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}