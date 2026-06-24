"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { getInvoices } from "@/services/client/dashboard/invoice.api";
import { getReservationDetails } from "@/services/client/dashboard/reservation.api";

import { ReservationDetailsSkeleton } from "./reservation-details-skeleton";
import { AddIncomeExpenseModal } from "./quick-actions/modals/add-income-and-expense-modal";
import { AddIncomeModal } from "./quick-actions/modals/add-income-modal";
import { Invoice } from "@/schema/client/reservation/invoice.schema";

type Props = {
    reservationId: number;
};

const formatDate = (date: string) =>
    new Date(date).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });

const formatRs = (value: number) =>
    `Rs ${new Intl.NumberFormat("en-NP").format(value)}`;

export function ReservationDetailsView({ reservationId }: Props) {
    const [incomeOpen, setIncomeOpen] = useState(false);
    const [expenseOpen, setExpenseOpen] = useState(false);
    const [bothOpen, setBothOpen] = useState(false);

    const { data: reservation, isLoading } = useQuery({
        queryKey: ["reservation", reservationId],
        queryFn: () => getReservationDetails(reservationId),
    });

    const { data: invoices, isLoading: invoicesLoading } = useQuery({
        queryKey: ["invoices", reservationId],
        queryFn: () => getInvoices(reservationId),
    });

    const remainingAmount = useMemo(() => {
        if (!reservation) return 0;
        return reservation.total_amount - reservation.paid_amount;
    }, [reservation]);

    if (isLoading || invoicesLoading) {
        return <ReservationDetailsSkeleton />;
    }

    if (!reservation) {
        return (
            <div className="p-6 text-muted-foreground">
                Reservation not found.
            </div>
        );
    }

    return (
        <div className="space-y-6 p-6">

            {/* HEADER */}
            <div className="flex items-start justify-between gap-6">
                <div>
                    <h1 className="text-2xl font-bold">
                        Reservation #{reservation.id}
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Overview, payment, invoices & financial control
                    </p>

                    <Badge className="mt-2 capitalize">
                        {reservation.status}
                    </Badge>
                </div>

                {/* TOP RIGHT ACTIONS */}
                <div className="flex flex-col items-end gap-2">
                    <div className="flex flex-wrap justify-end gap-2">
                        <Button onClick={() => setIncomeOpen(true)}>
                            Add Income
                        </Button>

                        <Button
                            variant="secondary"
                            onClick={() => setExpenseOpen(true)}
                        >
                            Add Expense
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => setBothOpen(true)}
                        >
                            Combined Entry
                        </Button>
                    </div>

                    <span className="text-xs text-muted-foreground">
                        Financial actions
                    </span>
                </div>
            </div>

            {/* SUMMARY GRID */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm">Guest</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1">
                        <p className="font-medium">{reservation.full_name}</p>
                        <p className="text-sm text-muted-foreground">
                            {reservation.email}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm">Stay</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 text-sm">
                        <p>Room {reservation.room.room_number}</p>
                        <p className="text-muted-foreground">
                            {reservation.guests} guests
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm">Dates</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 text-sm">
                        <p>Check-in: {formatDate(reservation.check_in)}</p>
                        <p className="text-muted-foreground">
                            Check-out: {formatDate(reservation.check_out)}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* PAYMENT SUMMARY */}
            <Card className="border-muted">
                <CardHeader>
                    <CardTitle>Payment Summary</CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                    <div className="flex justify-between">
                        <span>Total</span>
                        <span>{formatRs(reservation.total_amount)}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Paid</span>
                        <span>{formatRs(reservation.paid_amount)}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Discount</span>
                        <span>{formatRs(reservation.discount)}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-semibold">
                        <span>Remaining</span>
                        <span
                            className={
                                remainingAmount > 0
                                    ? "text-red-500"
                                    : "text-green-600"
                            }
                        >
                            {formatRs(remainingAmount)}
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* INVOICES */}
            {invoices  &&
                invoices.map((invoice: Invoice) => (
                    <Card key={invoice.id}>
                        <CardHeader>
                            <CardTitle>Invoice</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span>ID</span>
                                <span>#{invoice.id}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Type</span>
                                <Badge>{invoice.invoice_type}</Badge>
                            </div>

                            <div className="flex justify-between">
                                <span>Amount</span>
                                <span>{formatRs(invoice.amount)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Created</span>
                                <span>{formatDate(invoice.created_at)}</span>
                            </div>

                            <Separator />

                            <p className="text-muted-foreground">
                                {invoice.message}
                            </p>
                        </CardContent>
                    </Card>
                ))}

            {/* MODALS */}
            <AddIncomeModal
                open={incomeOpen}
                reservationId={reservationId}
                onOpenChange={setIncomeOpen}
            />

            <AddIncomeExpenseModal
                open={expenseOpen}
                reservationId={reservationId}
                onOpenChange={setExpenseOpen}
            />

            <AddIncomeExpenseModal
                open={bothOpen}
                reservationId={reservationId}
                onOpenChange={setBothOpen}
            />
        </div>
    );
}