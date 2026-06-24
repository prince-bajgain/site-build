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
  const [expenseAmount, setExpenseAmount] = useState("");

  const mutation = useMutation({
    mutationFn: () =>
      addIncomeAndExpense(
        {
          income_amount: Number(incomeAmount),
          expense_amount: Number(expenseAmount),
        },
        reservationId
      ),

    onSuccess: () => {
      toast.success("Invoice updated");

      queryClient.invalidateQueries({
        queryKey: ["invoice", reservationId],
      });

      onOpenChange(false);

      setIncomeAmount("");
      setExpenseAmount("");
    },
  });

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
          type="number"
          placeholder="Expense Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />

        <Button
          className="w-full"
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
        >
          Save Changes
        </Button>
      </div>
    </QuickActionModalShell>
  );
}