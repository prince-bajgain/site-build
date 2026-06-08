	export type DashboardKpiMetric = {
	value: number | string;
	trend: string;
	trend_text: string;
};

export type RoomBookingApiData = {
	id: number;
	room: {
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
	created_at: string;
	updated_at: string;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: number;
	total_price: string;
	status: "pending" | "booked" | "checked_in" | "checked_out" | "canceled" | "cancelled" | "confirmed"|"completed";
	is_extended: boolean;
	booking_type: string;
	before_extended_check_out: string | null;
	special_request: string | null;
};

export type DashboardKpiData = {
	revenue: DashboardKpiMetric;
	total_bookings: DashboardKpiMetric;
	total_guests_checked_in: DashboardKpiMetric;
	total_page_views: DashboardKpiMetric;
	room_bookings: RoomBookingApiData[];
};

export type DashboardKpiResponse = {
	status: string;
	message: string;
	data: DashboardKpiData;
};

export type FormattedDashboardKpi = {
	id: string;
	label: string;
	value: string;
	change: string;
	icon: string;
	iconImageSrc?: string;
	iconClassName: string;
	iconContainerClassName: string;
};
