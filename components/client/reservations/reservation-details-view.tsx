"use client";

import { useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    User,
    Calendar,
    BedDouble,
    CreditCard,
    ReceiptText,
    PlusCircle,
    MinusCircle,
    Layers,
    Download
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { getInvoices } from "@/services/client/dashboard/invoice.api";
import { getReservationDetails } from "@/services/client/dashboard/reservation.api";

import { ReservationDetailsSkeleton } from "./reservation-details-skeleton";
import { AddIncomeExpenseModal } from "./quick-actions/modals/add-income-and-expense-modal";
import { AddIncomeModal } from "./quick-actions/modals/add-income-modal";
import { Invoice } from "@/schema/client/reservation/invoice.schema";
import { useReactToPrint } from "react-to-print";
import ReservationPrintLayout from "./reservation-print-layout";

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
    const printRef = useRef<HTMLDivElement | null>(null);


    const { data: reservation, isLoading } = useQuery({
        queryKey: ["reservation", reservationId],
        queryFn: () => getReservationDetails(reservationId),
    });

    const { data: invoices, isLoading: invoicesLoading } = useQuery({
        queryKey: ["invoices", reservationId],
        queryFn: () => getInvoices(reservationId),
    });

    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: `Reservation-${reservation?.id ?? ""}`,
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
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrint}
                    >
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>

                    {/* Print Layout */}
                    <div style={{ display: "none" }}>
                        <div ref={printRef}>
                            <ReservationPrintLayout
                                reservation={reservation}
                                invoices={invoices ?? []}
                            />
                        </div>
                    </div>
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
                            className={`text-xl font-bold tracking-tight px-2.5 py-0.5 rounded-full text-sm ${remainingAmount > 0
                                ? "bg-red-50 text-red-600 dark:bg-red-950/50"
                                : "bg-green-50 text-green-700 dark:bg-green-950/50"
                                }`}
                        >
                            {formatRs(remainingAmount)}
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* INVOICES TABULAR SECTION */}
            <Card className="flex min-h-0 flex-1 flex-col gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
                <CardHeader className="border-b border-border/40 py-3">
                    <div className="flex items-center gap-2">
                        <ReceiptText className="h-5 w-5 text-muted-foreground" />
                        <CardTitle className="text-xl font-semibold text-foreground">Invoices</CardTitle>
                        <Badge className="h-6 rounded-none bg-primary px-2 text-xs font-medium text-white">
                            {invoices?.length || 0} {invoices?.length === 1 ? "Invoice" : "Invoices"}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-border/40">
                                <TableHead className="pl-6 pr-4 py-2 text-xs text-muted-foreground">Invoice ID</TableHead>
                                <TableHead className="px-4 py-2 text-xs text-muted-foreground">Type</TableHead>
                                <TableHead className="px-4 py-2 text-xs text-muted-foreground">Created Date</TableHead>
                                <TableHead className="px-4 py-2 text-xs text-muted-foreground">Message</TableHead>
                                <TableHead className="pr-6 pl-4 py-2 text-xs text-end text-muted-foreground">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices && invoices.length > 0 ? (
                                invoices.map((invoice: Invoice) => (
                                    <TableRow
                                        key={invoice.id}
                                        className="border-border/30 transition-colors"
                                    >
                                        <TableCell className="pl-6 pr-4 py-3 text-xs font-medium text-foreground">
                                            #{invoice.id}
                                        </TableCell>
                                        <TableCell className="px-4 py-3 text-xs">
                                            <Badge variant="outline" className="capitalize px-2 py-0.5 text-[11px] font-normal">
                                                {invoice.invoice_type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="px-4 py-3 text-xs font-medium text-muted-foreground">
                                            {formatDate(invoice.created_at)}
                                        </TableCell>
                                        <TableCell className="px-4 py-3 text-xs italic text-muted-foreground max-w-xs truncate">
                                            {invoice.message ? `"${invoice.message}"` : "—"}
                                        </TableCell>
                                        <TableCell className="pr-6 pl-4 py-3 text-xs font-semibold text-end text-foreground">
                                            {formatRs(invoice.amount)}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center text-sm text-muted-foreground">
                                        No invoices linked to this reservation.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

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