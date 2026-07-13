"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
    PlusCircle,
    MinusCircle,
    Layers,
    Download,
    ReceiptText,
    LogOut,
    ArrowLeft
} from "lucide-react";
import { checkOutReservation } from "@/services/client/dashboard/reservation.api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { getInvoices } from "@/services/client/dashboard/invoice.api";
import { getReservationDetails } from "@/services/client/dashboard/reservation.api";

import { ReservationDetailsSkeleton } from "./reservation-details-skeleton";
import { AddIncomeExpenseModal } from "./quick-actions/modals/add-income-and-expense-modal";
import { AddIncomeModal } from "./quick-actions/modals/add-income-modal";
import { Invoice } from "@/schema/client/reservation/invoice.schema";
import { useReactToPrint } from "react-to-print";
import ReservationPrintLayout from "./reservation-print-layout";
import { AddExpenseModal } from "./quick-actions/modals/add-expense-modal";
import { toast } from "sonner";
import { ClientReservationStatusBadge } from "@/components/common/status";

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
    const [checkoutConfirmOpen, setCheckoutConfirmOpen] = useState(false);
    const printRef = useRef<HTMLDivElement | null>(null);
    const router = useRouter();

    const queryClient = useQueryClient();

    const checkoutMutation = useMutation({
        mutationFn: () => checkOutReservation(reservationId),

        onSuccess: async () => {
            toast.success("Guest checked out successfully");

            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: ["reservation", reservationId],
                }),
                queryClient.invalidateQueries({
                    queryKey: ["reservations"],
                }),
            ]);

            setCheckoutConfirmOpen(false);
        },

        onError: (error: any) => {
            toast.error(
                error?.response?.data?.message ||
                "Failed to check out reservation"
            );
        },
    });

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
        <div className="mx-auto space-y-8 py-4">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1.5 px-2 text-xs text-muted-foreground mb-2"
                        onClick={() => router.push("/reservations/reservations")}
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Reservations
                    </Button>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">
                            Reservation #{reservation.id}
                        </h1>
                        <ClientReservationStatusBadge status={reservation.status} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        Overview, statements, invoices & financial reconciliation
                    </p>
                </div>

                {/* TOP RIGHT ACTIONS */}
                <div className="flex flex-wrap gap-2 sm:justify-end items-center">
                    {reservation.status === "ongoing" && (
                        <Button
                            variant="destructive"
                            size="sm"
                            className="h-8 gap-1.5 text-xs"
                            disabled={checkoutMutation.isPending}
                            onClick={() => setCheckoutConfirmOpen(true)}
                        >
                            <LogOut className="h-3.5 w-3.5" />
                            {checkoutMutation.isPending
                                ? "Checking Out..."
                                : "Check Out"}
                        </Button>
                    )}
                    <Button onClick={() => setIncomeOpen(true)} size="sm" variant="outline" className="h-8 cursor-pointer gap-1.5 text-xs">
                        <PlusCircle className="h-3.5 w-3.5" /> Add Income
                    </Button>
                    <Button variant="outline" onClick={() => setExpenseOpen(true)} size="sm" className="h-8 cursor-pointer gap-1.5 text-xs">
                        <MinusCircle className="h-3.5 w-3.5" /> Add Expense
                    </Button>
                    <Button variant="outline" onClick={() => setBothOpen(true)} size="sm" className="h-8 cursor-pointer gap-1.5 text-xs">
                        <Layers className="h-3.5 w-3.5" /> Combined
                    </Button>
                    <Button variant="default" size="sm" className="h-8 cursor-pointer gap-1.5 text-xs" onClick={handlePrint}>
                        <Download className="h-3.5 w-3.5" /> Export
                    </Button>

                    {/* Print Layout (Hidden from UI view) */}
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

            {/* MINIMAL OVERVIEW SHEET (GRID REPLACING MULTIPLE CARDS) */}
            <div className="grid gap-8 lg:grid-cols-3 border border-border/60 bg-card/20 rounded-lg p-6">

                {/* COLUMN 1: GUEST OVERVIEW */}
                <div className="space-y-3">
                    <h3 className="text-xs font-bold tracking-wider uppercase text-muted-foreground/80">Guest Profile</h3>
                    <div className="space-y-1 text-sm">
                        <p className="font-medium text-foreground">{reservation.full_name}</p>
                        <p className="text-muted-foreground text-xs truncate">{reservation.email}</p>
                    </div>
                </div>

                {/* COLUMN 2: STAY CONFIGURATION */}
                <div className="space-y-3">
                    <h3 className="text-xs font-bold tracking-wider uppercase text-muted-foreground/80">Stay Parameters</h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                        <div>
                            <span className="text-muted-foreground block">Accommodations</span>
                            <span className="font-medium text-foreground">Room {reservation.room?.room_number || ": Not Found"}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block">Occupants</span>
                            <span className="font-medium text-foreground">{reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}</span>
                        </div>
                        <div className="mt-1">
                            <span className="text-muted-foreground block">Check-In</span>
                            <span className="font-medium text-foreground">{formatDate(reservation.check_in)}</span>
                        </div>
                        <div className="mt-1">
                            <span className="text-muted-foreground block">Check-Out</span>
                            <span className="font-medium text-foreground">{formatDate(reservation.check_out)}</span>
                        </div>
                    </div>
                </div>

                {/* COLUMN 3: FINANCIAL RECONCILIATION SUMMARY */}
                <div className="space-y-3 lg:border-l lg:pl-8 border-border/60">
                    <h3 className="text-xs font-bold tracking-wider uppercase text-muted-foreground/80">Ledger Statement</h3>
                    <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Accommodations:</span>
                            <span className="font-medium text-foreground">{formatRs(reservation.total_amount)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Settled Payments:</span>
                            <span className="font-medium text-green-600 font-mono">-{formatRs(reservation.paid_amount)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Applied Discounts:</span>
                            <span className="font-medium text-muted-foreground">-{formatRs(reservation.discount)}</span>
                        </div>
                        <Separator className="my-1.5" />
                        <div className="flex justify-between items-baseline pt-0.5">
                            <span className="font-medium text-foreground">Remaining Balance:</span>
                            <span className={`text-base font-bold tracking-tight font-mono ${remainingAmount > 0 ? "text-destructive" : "text-green-600"}`}>
                                {formatRs(remainingAmount)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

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

            {/* CHECKOUT CONFIRMATION DIALOG */}
            <AlertDialog open={checkoutConfirmOpen} onOpenChange={setCheckoutConfirmOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Check out {reservation.full_name}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will mark the reservation as checked out and update the room's availability. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={checkoutMutation.isPending}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            disabled={checkoutMutation.isPending}
                            onClick={(e) => {
                                e.preventDefault();
                                checkoutMutation.mutate();
                            }}
                        >
                            {checkoutMutation.isPending ? "Checking Out..." : "Check Out"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* MODALS */}
            <AddIncomeModal
                open={incomeOpen}
                reservationId={reservationId}
                onOpenChange={setIncomeOpen}
            />

            <AddExpenseModal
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