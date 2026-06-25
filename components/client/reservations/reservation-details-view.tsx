"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
    User, 
    Calendar, 
    BedDouble, 
    CreditCard, 
    ReceiptText, 
    PlusCircle, 
    MinusCircle, 
    Layers 
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
            <div className="flex h-[50vh] items-center justify-center p-6 text-muted-foreground">
                Reservation not found.
            </div>
        );
    }

    return (
        <div className="mx-auto space-y-8">
            
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-extrabold tracking-tight">
                            Reservation #{reservation.id}
                        </h1>
                        <Badge variant="secondary" className="capitalize px-3 py-0.5 text-xs font-semibold tracking-wide">
                            {reservation.status}
                        </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                        Overview, payment, invoices & financial control
                    </p>
                </div>

                {/* TOP RIGHT ACTIONS */}
                <div className="flex flex-wrap gap-2 sm:justify-end items-center">
                    <Button onClick={() => setIncomeOpen(true)} size="sm" className="gap-1.5">
                        <PlusCircle className="h-4 w-4" /> Add Income
                    </Button>
                    <Button variant="secondary" onClick={() => setExpenseOpen(true)} size="sm" className="gap-1.5">
                        <MinusCircle className="h-4 w-4" /> Add Expense
                    </Button>
                    <Button variant="outline" onClick={() => setBothOpen(true)} size="sm" className="gap-1.5">
                        <Layers className="h-4 w-4" /> Combined Entry
                    </Button>
                </div>
            </div>

            {/* SUMMARY GRID */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="shadow-sm transition-all hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Guest Details</CardTitle>
                        <User className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="pt-2">
                        <p className="text-lg font-semibold tracking-tight">{reservation.full_name}</p>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">{reservation.email}</p>
                    </CardContent>
                </Card>

                <Card className="shadow-sm transition-all hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Stay Information</CardTitle>
                        <BedDouble className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="pt-2">
                        <p className="text-lg font-semibold tracking-tight">Room {reservation.room.room_number}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{reservation.guests} {reservation.guests === 1 ? 'guest' : 'guests'}</p>
                    </CardContent>
                </Card>

                <Card className="shadow-sm transition-all hover:shadow-md sm:col-span-2 lg:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Stay Dates</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="pt-2 space-y-1">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Check-in:</span>
                            <span className="font-medium text-end">{formatDate(reservation.check_in)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Check-out:</span>
                            <span className="font-medium text-end">{formatDate(reservation.check_out)}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* PAYMENT SUMMARY */}
            <Card className="shadow-sm border-muted">
                <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-4">
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                    <div>
                        <CardTitle className="text-lg">Payment Summary</CardTitle>
                        <CardDescription>Breakdown of fees, logic, and pending balances</CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3.5">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total</span>
                        <span className="font-medium">{formatRs(reservation.total_amount)}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Paid</span>
                        <span className="font-medium text-green-600">{formatRs(reservation.paid_amount)}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Discount</span>
                        <span className="font-medium text-muted-foreground">{formatRs(reservation.discount)}</span>
                    </div>

                    <Separator className="my-2" />

                    <div className="flex justify-between items-center pt-1">
                        <span className="text-base font-semibold">Remaining Balance</span>
                        <span
                            className={`text-xl font-bold tracking-tight px-2.5 py-0.5 rounded-full${
                                remainingAmount > 0
                                    ? "bg-red-50 text-red-600 dark:bg-red-950/50"
                                    : "bg-green-50 text-green-700 dark:bg-green-950/50"
                            }`}
                        >
                            {formatRs(remainingAmount)}
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* INVOICES SECTION */}
            {invoices && invoices.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b pb-2">
                        <ReceiptText className="h-5 w-5 text-muted-foreground" />
                        <h2 className="text-lg font-bold tracking-tight">Invoices ({invoices.length})</h2>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {invoices.map((invoice: Invoice) => (
                            <Card key={invoice.id} className="shadow-sm border border-muted/60 bg-card/50">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-semibold">Invoice #{invoice.id}</CardTitle>
                                        <Badge variant="outline" className="capitalize text-xs font-normal">
                                            {invoice.invoice_type}
                                        </Badge>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-2.5 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Amount</span>
                                        <span className="font-semibold tracking-tight">{formatRs(invoice.amount)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Created</span>
                                        <span className="text-muted-foreground">{formatDate(invoice.created_at)}</span>
                                    </div>

                                    {invoice.message && (
                                        <>
                                            <Separator className="my-2" />
                                            <p className="text-xs italic text-muted-foreground bg-muted/30 p-2 rounded-md">
                                                "{invoice.message}"
                                            </p>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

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