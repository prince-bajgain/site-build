"use client";

import { useQuery } from "@tanstack/react-query";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { getInvoice } from "@/services/client/dashboard/invoice.api";
import { getReservationDetails } from "@/services/client/dashboard/reservation.api";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AddIncomeExpenseModal } from "./quick-actions/modals/add-income-and-expense-modal";
import { AddIncomeModal } from "./quick-actions/modals/add-income-modal";


type Props = {
    reservationId: number;
};

export function ReservationDetailsView({
    reservationId,
}: Props) {
    const [incomeOpen, setIncomeOpen] = useState(false);
    const [expenseOpen, setExpenseOpen] = useState(false);
    const [bothOpen, setBothOpen] = useState(false);
    const { data: reservation, isLoading } = useQuery({
        queryKey: ["reservation", reservationId],
        queryFn: () => getReservationDetails(reservationId),
    });

    const { data: invoice, isLoading: invoiceLoading } = useQuery({
        queryKey: ["invoice", reservationId],
        queryFn: () => getInvoice(reservationId),
    });

    if (isLoading || invoiceLoading) {
        return (
            <div className="p-6">
                Loading reservation...
            </div>
        );
    }

    if (!reservation) {
        return (
            <div className="p-6">
                Reservation not found.
            </div>
        );
    }

    return (
        <div className="space-y-6 p-6">
            <div>
                <h1 className="text-2xl font-bold">
                    Reservation #{reservation.id}
                </h1>

                <p className="text-muted-foreground">
                    Reservation Details & Invoice
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Reservation Summary</CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-3">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Reservation ID
                        </p>

                        <p className="font-medium">
                            #{reservation.id}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Status
                        </p>

                        <Badge>
                            {reservation.status}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Guests
                        </p>

                        <p>{reservation.guests}</p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Guest Information</CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Full Name
                        </p>

                        <p>{reservation.full_name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Email
                        </p>

                        <p>{reservation.email}</p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Phone
                        </p>

                        <p>{reservation.phone}</p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Stay Information</CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-2">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Room
                        </p>

                        <p>
                            {reservation.room.room_number}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Check In
                        </p>

                        <p>{reservation.check_in}</p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Check Out
                        </p>

                        <p>{reservation.check_out}</p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Payment Summary</CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                    <div className="flex justify-between">
                        <span>Total Amount</span>
                        <span>Rs {reservation.total_amount}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Paid Amount</span>
                        <span>Rs {reservation.paid_amount}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Discount</span>
                        <span>Rs {reservation.discount}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between font-semibold">
                        <span>Remaining</span>
                        <span>
                            Rs{" "}
                            {reservation.total_amount -
                                reservation.paid_amount}
                        </span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Financial Actions</CardTitle>
                </CardHeader>

                <CardContent className="flex flex-wrap gap-3">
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
                        Add Income & Expense
                    </Button>
                </CardContent>
            </Card>

            {invoice && (
                <Card>
                    <CardHeader>
                        <CardTitle>Invoice</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span>Invoice ID</span>
                            <span>#{invoice.id}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Invoice Type</span>
                            <Badge>{invoice.invoice_type}</Badge>
                        </div>

                        <div className="flex justify-between">
                            <span>Amount</span>
                            <span>Rs {invoice.amount}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Created At</span>
                            <span>
                                {new Date(invoice.created_at).toLocaleString()}
                            </span>
                        </div>

                        <Separator />

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Message
                            </p>

                            <p>{invoice.message}</p>
                        </div>
                    </CardContent>
                </Card>
            )}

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