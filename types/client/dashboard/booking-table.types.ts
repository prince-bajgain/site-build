export type ClientDashboardBookingApiStatus =
	| "pending"
	| "booked"
	| "confirmed"
	| "checked_in"
	| "checked_out"
	| "canceled"
	| "cancelled"
	| "completed";

export type ClientDashboardBookingStatus =
	| "pending"
	| "booked"
	| "checked-in"
	| "checked-out"
	| "canceled"
	| "cancelled"
	| "completed";


export type ClientDashboardRoomDetails = {
	id: number;
	created_at: string;
	updated_at: string;
	name: string;
	slug: string;
	price: number;
	main_image: string | null;
	capacity: number;
	room_number: string;
	is_booked: boolean;
	room_type: number;
	floor: number;
	facilities: number[];
};

export type ClientDashboardBooking = {
	id: number;
	room: ClientDashboardRoomDetails | number;
	created_at: string;
	updated_at: string;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: number;
	total_price: string;
	status: ClientDashboardBookingApiStatus;
	is_extended: boolean;
	booking_type: string;
	before_extended_check_out: string | null;
	special_request: string | null;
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
