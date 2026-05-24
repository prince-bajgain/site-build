export type DashboardKpiMetric = {
	value: number | string;
	trend: string;
	trend_text: string;
};

export type DashboardKpiData = {
	revenue: DashboardKpiMetric;
	total_bookings: DashboardKpiMetric;
	total_guests_checked_in: DashboardKpiMetric;
	total_page_views: DashboardKpiMetric;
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
