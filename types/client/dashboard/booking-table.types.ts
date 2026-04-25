export type ClientDashboardBookingApiStatus =
	| "pending"
	| "booked"
	| "checked_in"
	| "checked_out"
	| "canceled"
	| "cancelled";

export type ClientDashboardBookingStatus =
	| "pending"
	| "booked"
	| "checked-in"
	| "checked-out"
	| "canceled";

export type ClientDashboardRoomDetails = {
	id: number;
	room_number: string;
	room_type: string;
	price_per_night: string;
};

export type ClientDashboardBooking = {
	id: number;
	room: number;
	room_details: ClientDashboardRoomDetails;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: number;
	total_price: string;
	status: ClientDashboardBookingApiStatus;
	created_at: string;
};

export type BookingRow = {
	id: string;
	guestId: string;
	guestName: string;
	roomNo: string;
	checkIn: string;
	checkOut: string;
	amount: string;
	status: ClientDashboardBookingStatus;
	guestCount: number;
	raw: ClientDashboardBooking;
};
