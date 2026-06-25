"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { QuickActionModalShell } from "@/components/client/reservations/quick-actions/quick-action-modal-shell";

import { addExpense } from "@/services/client/dashboard/invoice.api";

type Props = {
    open: boolean;
    reservationId: number;
    onOpenChange: (open: boolean) => void;
};

export function AddExpenseModal({
    open,
    reservationId,
    onOpenChange,
}: Props) {
    const queryClient = useQueryClient();

    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");

    const mutation = useMutation({
        mutationFn: () =>
            addExpense({
                reservation: reservationId,
                amount: Number(amount),
                message,
            }),

        onSuccess: () => {
            toast.success("Expense added successfully");

            queryClient.invalidateQueries({
                queryKey: ["invoices", reservationId],
            });

            setAmount("");
            setMessage("");

            onOpenChange(false);
        },

        onError: () => {
            toast.error("Failed to add expense");
        },
    });

    const handleSubmit = () => {
        if (!amount.trim()) {
            toast.error("Amount is required");
            return;
        }

        if (!message.trim()) {
            toast.error("Message is required");
            return;
        }

        mutation.mutate();
    };

    return (
        <QuickActionModalShell
            open={open}
            onOpenChange={onOpenChange}
            title="Add Expense"
            description="Add Expense to this reservation."
        >
            <div className="space-y-4">
                <Input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <Textarea
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />

                <Button
                    className="w-full"
                    onClick={handleSubmit}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? "Saving..." : "Save Expense"}
                </Button>
            </div>
        </QuickActionModalShell>
    );
}