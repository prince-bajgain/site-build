import {
  Users,
  CalendarCheck,
  CheckCircle2,
  BedDouble,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ReservationDashboard } from "@/schema/client/reservation/reservation.schema";
import { cn } from "@/lib/utils";

type ReservationStatCardsProps = {
  data: ReservationDashboard;
};

export function ReservationStatCards({
  data,
}: ReservationStatCardsProps) {
  const metrics = [
    {
      id: "guests",
      label: "Total Guests",
      value: data.total_guests,
      icon: Users,
      iconClassName: "text-blue-500",
      iconContainerClassName: "bg-blue-100",
    },
    {
      id: "bookings",
      label: "Total Bookings",
      value: data.total_bookings,
      icon: CalendarCheck,
      iconContainerClassName: "bg-warning-3",
      iconClassName: "text-warning-9",
    },
    {
      id: "ongoing",
      label: "Ongoing Stays",
      value: data.total_ongoing,
      icon: BedDouble,
      iconContainerClassName: "bg-success-3",
      iconClassName: "text-success-9",
    },
    {
      id: "completed",
      label: "Completed Stays",
      value: data.total_completed,
      icon: CheckCircle2,
      iconClassName: "text-cyan-500",
      iconContainerClassName: "bg-cyan-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <Card
            key={metric.id}
            className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
          >
            <CardContent className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-none",
                    metric.iconContainerClassName
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4",
                      metric.iconClassName
                    )}
                  />
                </span>

                <p className="text-sm font-medium text-neutral-9">
                  {metric.label}
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold text-foreground">
                  {metric.value.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}