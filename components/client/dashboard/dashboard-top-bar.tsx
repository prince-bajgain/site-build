import { Download } from "lucide-react"
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button"
import { useAppSelector } from "@/store/hooks";
import { DateFilterDropdown } from "../../common/date-filter-dropdown"

type DashboardTopBarProps = {
  userName?: string
}

export function DashboardTopBar() {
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
  
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">{greeting}, {userName}</h1>

      <div className="flex items-center gap-2">
        <DateFilterDropdown />

        <Button className="h-9 shrink-0 rounded-none px-4 text-sm font-medium">
          <Download className="size-4" />
          Export
        </Button>
      </div>
    </div>
  )
}
