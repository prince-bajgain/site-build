import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { getDashboardKpiData } from "@/services/client/dashboard/dashboard-kpi.api";
import type { BookingRow } from "@/lib/client/dashboard.data";
import type { RoomBookingApiData } from "@/types/client/dashboard/dashboard-kpi.types";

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

const mapStatusToBookingStatus = (
	status: RoomBookingApiData["status"]
): BookingRow["status"] => {
	if (status === "checked_in") return "checked-in";
	if (status === "checked_out") return "checked-out";
	if (status === "cancelled" || status === "canceled") return "canceled";
	if (status === "completed") return "checked-out";
	return "booked";
};

const mapRoomBookingToRow = (booking: RoomBookingApiData): BookingRow => {
	return {
		id: String(booking.id),
		guestId: `GST-${String(booking.id).padStart(4, "0")}`,
		guestName: booking.full_name,
		roomNo: booking.room?.room_number || String(booking.room),
		checkIn: booking.check_in,
		checkOut: booking.check_out,
		amount: formatAmount(booking.total_price),
		status: mapStatusToBookingStatus(booking.status),
	};
};

export const useDashboardRoomBookings = () => {
	const query = useQuery({
		queryKey: ["client", "dashboard", "room-bookings"],
		queryFn: async () => {
			const response = await getDashboardKpiData();
			return response.data.room_bookings;
		},
	});

	const rows = useMemo(() => {
		if (!query.data) return [];
		return query.data.map(mapRoomBookingToRow);
	}, [query.data]);

	return {
		...query,
		rows,
		isLoading: query.isLoading || query.isPending,
	};
};
