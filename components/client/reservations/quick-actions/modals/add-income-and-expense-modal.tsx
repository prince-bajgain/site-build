"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { QuickActionModalShell } from "@/components/client/reservations/quick-actions/quick-action-modal-shell";

import { addIncomeAndExpense } from "@/services/client/dashboard/invoice.api";

type Props = {
  open: boolean;
  reservationId: number;
  onOpenChange: (open: boolean) => void;
};

export function AddIncomeExpenseModal({
  open,
  reservationId,
  onOpenChange,
}: Props) {
  const queryClient = useQueryClient();

  const [incomeAmount, setIncomeAmount] = useState("");
  const [incomeMessage, setIncomeMessage] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseMessage, setExpenseMessage] = useState("");

  const mutation = useMutation({
    mutationFn: () =>
      addIncomeAndExpense(
        {
          income_amount: Number(incomeAmount || 0),
          income_message: incomeMessage,
          expense_amount: Number(expenseAmount || 0),
          expense_message: expenseMessage,
        },
        reservationId
      ),

    onSuccess: async () => {
      toast.success("Invoice updated");

      await queryClient.invalidateQueries({
        queryKey: ["invoices", reservationId],
      });

      setIncomeAmount("");
      setIncomeMessage("");
      setExpenseAmount("");
      setExpenseMessage("");

      onOpenChange(false);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to update invoice"
      );
    },
  });

  const handleSubmit = () => {
    if (!incomeAmount.trim() && !expenseAmount.trim()) {
      toast.error("Enter income amount or expense amount");
      return;
    }

    mutation.mutate();
  };

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={onOpenChange}
      title="Add Income & Expense"
      description="Update reservation finances."
    >
      <div className="space-y-4">
        <Input
          type="number"
          placeholder="Income Amount"
          value={incomeAmount}
          onChange={(e) => setIncomeAmount(e.target.value)}
        />

        <Input
          type="text"
          placeholder="Income Message"
          value={incomeMessage}
          onChange={(e) => setIncomeMessage(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Expense Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />

        <Input
          type="text"
          placeholder="Expense Message"
          value={expenseMessage}
          onChange={(e) => setExpenseMessage(e.target.value)}
        />

        <Button
          className="w-full"
          onClick={handleSubmit}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </QuickActionModalShell>
  );
}