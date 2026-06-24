"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { toast } from "sonner";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

import { ReservationList } from "@/schema/client/reservation/reservation.schema";
import { checkOutReservation } from "@/services/client/dashboard/reservation.api";
import { useReservations } from "@/hooks/client/reservations/useReservations";

interface CheckOutModalProps {
	open: boolean;
	allRows: ReservationList;
	onOpenChange: (open: boolean) => void;
	onSuccess?: () => void;
}

export function CheckOutModal({
	open,
	onOpenChange,
	allRows,
	onSuccess,
}: CheckOutModalProps) {
	const [loading, setLoading] = useState(false);
	const [searchTerm, setSearchTerm] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [selectedReservationId, setSelectedReservationId] =
		useState<string>("");

	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchTerm);
		}, 500);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	const {
		data: searchedReservations = [],
		isLoading: fetchingReservations,
	} = useReservations({
		search: debouncedSearch || undefined,
	});

	const reservations = useMemo(() => {
		const source =
			!searchTerm.trim()
				? allRows
				: searchedReservations;

		return source.filter(
			(reservation) => reservation.status === "ongoing"
		);
	}, [allRows, searchedReservations, searchTerm]);

	useEffect(()=>{
		console.log("FIlteredReservations:",reservations)
		console.log("Searched:",searchedReservations)
		console.log("All Rows:",allRows)
	},[reservations,searchedReservations,allRows])

	const selectedReservation = useMemo(
		() =>
			reservations.find(
				(reservation) =>
					String(reservation.id) === selectedReservationId
			),
		[reservations, selectedReservationId]
	);

	const handleCheckout = async () => {
		if (!selectedReservationId) {
			toast.error("Please select a reservation.");
			return;
		}

		try {
			setLoading(true);

			await checkOutReservation(Number(selectedReservationId));

			toast.success("Guest has been checked out successfully.");

			setSelectedReservationId("");
			setSearchTerm("");
			setDebouncedSearch("");

			onOpenChange(false);
			onSuccess?.();
		} catch (error: any) {
			toast.error(
				error?.response?.data?.message ||
				error?.response?.data?.detail ||
				"Something went wrong."
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<Dialog
			open={open}
			onOpenChange={(value) => {
				if (!loading) {
					if (!value) {
						setSearchTerm("");
						setDebouncedSearch("");
						setSelectedReservationId("");
					}

					onOpenChange(value);
				}
			}}
		>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Check Out Guest</DialogTitle>

					<DialogDescription>
						Search and select a reservation to check out.
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-4">
					<div className="relative">
						<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

						<Input
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder="Search by reservation ID, guest, phone or room..."
							className="pl-9 pr-9"
						/>

						{fetchingReservations && searchTerm && (
							<Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
						)}
					</div>

					<Select
						value={selectedReservationId}
						onValueChange={setSelectedReservationId}
					>
						<SelectTrigger>
							<SelectValue placeholder="Select reservation" />
						</SelectTrigger>

						<SelectContent className="max-h-72">
							{reservations.length > 0 ? (
								reservations.map((reservation) => (
									<SelectItem
										key={reservation.id}
										value={String(reservation.id)}
									>
										<div className="flex flex-col">
											<span className="font-medium">
												#{reservation.id} •{" "}
												{reservation.full_name}
											</span>

											<span className="text-xs text-muted-foreground">
												Room{" "}
												{reservation.room.room_number}
											</span>
										</div>
									</SelectItem>
								))
							) : (
								<div className="px-3 py-4 text-center text-sm text-muted-foreground">
									No reservations found
								</div>
							)}
						</SelectContent>
					</Select>

					{selectedReservation && (
						<div className="rounded-md border bg-muted/30 p-3">
							<div className="font-medium">
								{selectedReservation.full_name}
							</div>

							<div className="mt-1 text-sm text-muted-foreground">
								Reservation #
								{selectedReservation.id}
							</div>

							<div className="text-sm text-muted-foreground">
								Room{" "}
								{
									selectedReservation.room
										.room_number
								}
							</div>

							<div className="text-sm text-muted-foreground">
								Check In:{" "}
								{
									selectedReservation.check_in
								}
							</div>

							<div className="text-sm text-muted-foreground">
								Check Out:{" "}
								{
									selectedReservation.check_out
								}
							</div>
						</div>
					)}
				</div>

				<DialogFooter>
					<Button
						variant="outline"
						disabled={loading}
						onClick={() => onOpenChange(false)}
					>
						Cancel
					</Button>

					<Button
						onClick={handleCheckout}
						disabled={
							loading ||
							fetchingReservations ||
							!selectedReservationId
						}
						className="min-w-32"
					>
						{loading ? (
							<>
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
								Checking Out...
							</>
						) : (
							"Checkout"
						)}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}