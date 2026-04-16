"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PlansTable } from "@/components/super-admin/plans/super-admin-plans-table"
import { AddPlanDialog } from "@/components/super-admin/plans/super-admin-add-plan"
import { initialPlans } from "@/lib/super-admin/plan.data"
import { Plan } from "@/schema/super-admin/plan.schema"
import { showAppToast } from "@/components/common/toaster"

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>(initialPlans)
  const [dialogOpen, setDialogOpen] = useState(false)

  const toggleVisibility = (id: string) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, visibleOnSite: !p.visibleOnSite } : p
      )
    )
  }

  const handleAddPlan = (newPlan: Plan) => {
    setPlans((prev) => [...prev, newPlan])
    showAppToast({
      title: "Plan Added",
      subtitle: "Plan was added successfully",
    })
  }

  const handleEditPlan = (updatedPlan: Plan) => {
    setPlans((prev) => prev.map((p) => p.id === updatedPlan.id ? updatedPlan : p))
    showAppToast({
      title: "Plan Updated",
      subtitle: "Plan was updated successfully",
    })
  }

  const handleDeletePlan = (id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id))
    showAppToast({
      title: "Plan Deleted",
      subtitle: "Plan was deleted successfully",
    })
  }

  return (
    <div className="space-y-5">
      {/* ── Header ── */}
      <div className="flex justify-between items-center px-1.5">
        <h1 className="text-xl font-bold text-gray-900">Plans</h1>
        <Button
          onClick={() => setDialogOpen(true)} className="gap-2 px-5 h-10 bg-secondary-4 hover:bg-secondary-5 rounded-sm">
          <Plus className="size-4" />
          Add New Plan
        </Button>
      </div>

      {/* ── Table ── */}
      <PlansTable
        plans={plans}
        toggleVisibility={toggleVisibility}
        onEdit={handleEditPlan}
        onDelete={handleDeletePlan}
      />

      {/* ── Add New Plan Dialog ── */}
      <AddPlanDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onAdd={handleAddPlan}
      />
    </div>
  )
}
