import { useMemo } from "react";

import { useQuery } from "@tanstack/react-query";

import { getBookingTableData } from "@/services/client/dashboard/booking-table.api";
import type {
    BookingRow,
    ClientDashboardBooking,
    ClientDashboardBookingStatus,
} from "@/types/client/dashboard/booking-table.types";

const toUiStatus = (status: ClientDashboardBooking["status"]): ClientDashboardBookingStatus => {
    if (status === "pending") return "pending";
    if (status === "confirmed") return "checked-in";
    if (status === "checked_in") return "checked-in";
    if (status === "checked_out") return "checked-out";
    if (status === "cancelled") return "cancelled";
    if (status === "canceled") return "cancelled";
    if (status === "completed") return "checked-out";
    return "booked";
};

const formatAmount = (totalPrice: string) => {
    const value = Number(totalPrice);

    if (!Number.isFinite(value)) {
        return totalPrice;
    }

    return new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
};

const getRoomNumber = (booking: ClientDashboardBooking) => {
    if (typeof booking.room === "object" && booking.room !== null) {
        return booking.room.room_number;
    }

    return String(booking.room);
};

const mapBookingToRow = (booking: ClientDashboardBooking): BookingRow => {
    return {
        id: String(booking.id),
        guestId: `GST-${String(booking.id).padStart(4, "0")}`,
        guestName: booking.full_name,
        roomNo: getRoomNumber(booking),
        checkIn: booking.check_in,
        checkOut: booking.check_out,
        amount: formatAmount(booking.total_price),
        status: toUiStatus(booking.status),
        guestCount: booking.guests,
        raw: booking,
    };
};

type UseBookingTableOptions = {
  enabled?: boolean;
  statuses?: ClientDashboardBooking["status"][];
  filters?: Record<string, string>;
};


export const useBookingTable = (options?: UseBookingTableOptions) => {
 const query = useQuery({
  queryKey: [
    "client",
    "dashboard",
    "bookings",
    options?.filters,
  ],
  queryFn: async () => {
    return getBookingTableData(options?.filters)
  },
  enabled: options?.enabled ?? true,
})

  const rows = useMemo(() => {
    if (!query.data) return [];

    const mapped = query.data.map(mapBookingToRow);

    if (!options?.statuses?.length) {
      return mapped;
    }

    return mapped.filter((row) =>
      options.statuses!.includes(row.raw.status)
    );
  }, [query.data, options?.statuses]);

  return {
    ...query,
    rows,
  };
};
