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
	| "confirmed"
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
	created_at: string;
	updated_at: string;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	room_type?: {
		id: number,
		created_at: string,
		updated_at: string,
		name: string,
		slug: string,
		starting_price: number,
		image: string,
		room_counts: number,
	} | null,
	guests: number;
	status: ClientDashboardBookingApiStatus;
};

export type BookingRow = {
	id: string;
	guestId: string;
	full_name: string;
	email: string,
	phone: string,
	checkIn: string;
	checkOut: string;
	status: ClientDashboardBookingStatus;
	guestCount: number;
	room_type: {
		id: number,
		created_at: string,
		updated_at: string,
		name: string,
		slug: string,
		starting_price: number,
		image: string,
		room_counts: number,
	} | null,
	raw: ClientDashboardBooking;
};
