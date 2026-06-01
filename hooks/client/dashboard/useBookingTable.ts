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
	if (status === "checked_in") return "checked-in";
	if (status === "checked_out") return "checked-out";
	if (status === "cancelled") return "canceled";
	if (status === "canceled") return "canceled";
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

const mapBookingToRow = (booking: ClientDashboardBooking): BookingRow => {
	return {
		id: String(booking.id),
		guestId: `GST-${String(booking.id).padStart(4, "0")}`,
		guestName: booking.full_name,
		roomNo: booking.room?.room_number || String(booking.room),
		checkIn: booking.check_in,
		checkOut: booking.check_out,
		amount: formatAmount(booking.total_price),
		status: toUiStatus(booking.status),
		guestCount: booking.guests,
		raw: booking,
	};
};

export const useBookingTable = () => {
	const query = useQuery({
		queryKey: ["client", "dashboard", "bookings"],
		queryFn: getBookingTableData,
	});

	const rows = useMemo(() => {
		if (!query.data) return [];
		return query.data.map(mapBookingToRow);
	}, [query.data]);

	return {
		...query,
		rows,
	};
};
