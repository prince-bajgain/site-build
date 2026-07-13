"use client";

import { Invoice } from "@/schema/client/reservation/invoice.schema";
import { Reservation } from "@/schema/client/reservation/reservation.schema";
import { useAppSelector } from "@/store/hooks";

type ReservationPrintLayoutProps = {
    reservation: Reservation;
    invoices: Invoice[];
};

const formatDate = (date: string) =>
    new Date(date).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });

const formatRs = (value: number) =>
    `Rs ${new Intl.NumberFormat("en-NP").format(value)}`;

export default function ReservationPrintLayout({
    reservation,
    invoices,
}: ReservationPrintLayoutProps) {
    const user = useAppSelector((state) => state.authentication.user);
    const remaining = reservation.total_amount - reservation.paid_amount;

    return (
        <div className="p-6 bg-white text-xs text-gray-900">
            {/* INVOICE HEADER */}
            <header className="mb-4 flex items-start justify-between border-b border-gray-200 pb-3">
                <div>
                    <div className="mb-2 text-[10px] leading-tight text-gray-700">
                        <div className="text-[11px] font-semibold">Booking Reference: #{reservation.id}</div>
                        <div>Status: {reservation.status}</div>
                    </div>
                    <h1 className="text-base font-semibold">Reservation Data</h1>
                </div>
                <div className="text-right text-[10px] text-gray-600">
                    <div>Printed by: {user?.full_name || "N/A"}</div>
                    <div>Printed on: {new Date().toLocaleString()}</div>
                </div>
            </header>

            {/* GUEST & STAY PARAMETERS INFO SECTION */}
            <section className="mb-4 rounded border border-gray-200 p-3 text-[11px]">
                <h2 className="mb-2 text-[12px] font-semibold text-gray-800">User Information</h2>
                <div className="grid grid-cols-1 gap-y-1 sm:grid-cols-2">
                    <div>
                        <span className="font-medium text-gray-600">Full Name: </span>
                        <span className="text-gray-900">{reservation.full_name}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Email: </span>
                        <span className="text-gray-900">{reservation.email}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Phone: </span>
                        <span className="text-gray-900">{reservation.phone}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Room: </span>
                        <span className="text-gray-900">Room {reservation.room?.room_number || ": Not found"} </span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Guests: </span>
                        <span className="text-gray-900">{reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Check In: </span>
                        <span className="text-gray-900">{formatDate(reservation.check_in)}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Check Out: </span>
                        <span className="text-gray-900">{formatDate(reservation.check_out)}</span>
                    </div>
                </div>
            </section>

            {/* INVOICE HISTORY SECTION */}
            <section className="mb-4 rounded border border-gray-200 p-3 text-[11px]">
                <h2 className="mb-2 text-[12px] font-semibold text-gray-800">Ledger Statement History</h2>

                <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                        <tr className="border-b border-gray-200 text-gray-600 font-medium">
                            <th className="pb-1 pr-2">Invoice ID</th>
                            <th className="pb-1 px-2">Type</th>
                            <th className="pb-1 px-2">Message</th>
                            <th className="pb-1 px-2">Created</th>
                            <th className="pb-1 px-2">Updated</th>
                            <th className="pb-1 pl-2 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-900">
                        {invoices && invoices.length > 0 ? (
                            invoices.map((invoice) => (
                                <tr key={invoice.id}>
                                    <td className="py-1.5 pr-2 font-mono">#{invoice.id}</td>
                                    <td className="py-1.5 px-2 capitalize">{invoice.invoice_type}</td>
                                    <td className="py-1.5 px-2 text-gray-700">
                                        {invoice.message || "—"}
                                    </td>
                                    <td className="py-1.5 px-2 text-gray-600">
                                        {new Date(invoice.created_at).toLocaleDateString(undefined, {
                                            dateStyle: "medium"
                                        })}
                                    </td>
                                    <td className="py-1.5 px-2 text-gray-600">
                                        {new Date(invoice.updated_at).toLocaleDateString(undefined, {
                                            dateStyle: "medium"
                                        })}
                                    </td>
                                    <td className="py-1.5 pl-2 text-right font-medium">{formatRs(invoice.amount)}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="py-3 text-center text-gray-500 italic">
                                    No itemized ledger transactions located for this balance sheet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>

            {/* FINANCIAL SUMMARY RECONCILIATION */}
            <div className="flex justify-end mb-4">
                <div className="w-64 rounded border border-gray-200 p-3 text-[11px] space-y-1">
                    <div className="flex justify-between text-gray-600">
                        <span>Total Accommodations:</span>
                        <span className="text-gray-900 font-medium">{formatRs(reservation.total_amount)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Settled Payments:</span>
                        <span className="text-gray-900 font-medium">{formatRs(reservation.paid_amount)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Applied Discounts:</span>
                        <span className="text-gray-900 font-medium">{formatRs(reservation.discount)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-1.5 flex justify-between items-baseline font-semibold text-gray-900">
                        <span className="text-[12px]">Remaining:</span>
                        <span className="text-lg tracking-tight">{formatRs(remaining)}</span>
                    </div>
                </div>
            </div>

            {/* PRINT FOOTER SIGN-OFF */}
            <footer className="mt-6 border-t border-gray-200 pt-3 text-center text-[9px] text-gray-500">
                <div>Thank you for choosing your stay with us. For financial audits, reference Statement Record #{reservation.id}.</div>
            </footer>
        </div>
    );
}