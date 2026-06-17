import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
	Bed,
	BedDouble,
	CalendarClock,
	DollarSign,
	DoorOpen,
	Eye,
} from "lucide-react";

import { getDashboardKpiData } from "@/services/client/dashboard/dashboard-kpi.api";
import type { DashboardMetric } from "@/lib/client/dashboard.data";
import type { DashboardKpiData } from "@/types/client/dashboard/dashboard-kpi.types";

const iconConfig = {
	revenue: {
		icon: DollarSign,
		iconImageSrc: "/icons/dashboard/dollar.png",
		iconClassName: "text-success-9",
		iconContainerClassName: "bg-transparent",
	},
	total_bookings: {
		icon: CalendarClock,
		iconImageSrc: undefined,
		iconClassName: "text-warning-8",
		iconContainerClassName: "bg-warning-2",
	},
	total_guests_checked_in: {
		icon: BedDouble,
		iconImageSrc: undefined,
		iconClassName: "text-neutral-8",
		iconContainerClassName: "bg-neutral-3",
	},
	total_page_views: {
		icon: Eye,
		iconImageSrc: undefined,
		iconClassName: "text-primary-6",
		iconContainerClassName: "bg-primary-1",
	},
};

const formatCurrency = (value: number | string): string => {
	const numValue = typeof value === "string" ? parseFloat(value) : value;

	if (!Number.isFinite(numValue)) {
		return String(value);
	}

	return new Intl.NumberFormat("en-NP", {
		style: "currency",
		currency: "NPR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(numValue);
};

const formatValue = (id: string, value: number | string): string => {
	if (id === "revenue") {
		return formatCurrency(value);
	}

	return String(value);
};

const mapApiDataToMetrics = (data: DashboardKpiData): DashboardMetric[] => {
	return [
		{
			id: "revenue",
			label: "Revenue",
			value: formatValue("revenue", data.revenue.value),
			change: data.revenue.trend,
			icon: iconConfig.revenue.icon,
			iconImageSrc: iconConfig.revenue.iconImageSrc,
			iconClassName: iconConfig.revenue.iconClassName,
			iconContainerClassName: iconConfig.revenue.iconContainerClassName,
		},
		{
			id: "bookings",
			label: "Total Bookings",
			value: formatValue("bookings", data.total_bookings.value),
			change: data.total_bookings.trend,
			icon: iconConfig.total_bookings.icon,
			iconImageSrc: iconConfig.total_bookings.iconImageSrc,
			iconClassName: iconConfig.total_bookings.iconClassName,
			iconContainerClassName: iconConfig.total_bookings.iconContainerClassName,
		},
		{
			id: "checked-in",
			label: "Total Guest Checked In",
			value: formatValue("checked-in", data.total_guests_checked_in.value),
			change: data.total_guests_checked_in.trend,
			icon: iconConfig.total_guests_checked_in.icon,
			iconImageSrc: iconConfig.total_guests_checked_in.iconImageSrc,
			iconClassName: iconConfig.total_guests_checked_in.iconClassName,
			iconContainerClassName: iconConfig.total_guests_checked_in.iconContainerClassName,
		},
		{
			id: "page-views",
			label: "Total Page Views",
			value: formatValue("page-views", data.total_page_views.value),
			change: data.total_page_views.trend,
			icon: iconConfig.total_page_views.icon,
			iconImageSrc: iconConfig.total_page_views.iconImageSrc,
			iconClassName: iconConfig.total_page_views.iconClassName,
			iconContainerClassName: iconConfig.total_page_views.iconContainerClassName,
		},
	];
};


export const useDashboardKpi = () => {
	const query = useQuery({
		queryKey: ["client", "dashboard", "kpi"],
		queryFn: async () => {
			const response = await getDashboardKpiData();
			return response.data;
		},
	});

	const metrics = useMemo(() => {
		if (!query.data) return [];
		console.log("Mapped Data",query.data);
		
		return mapApiDataToMetrics(query.data);
	}, [query.data]);
	

	return {
		...query,
		metrics,
		isLoading: query.isLoading || query.isPending,
	};
};
