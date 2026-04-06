"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PlansTable } from "@/components/super-admin/super-admin-plans-table"
import { initialPlans } from "@/lib/super-admin/plan.data"
import { Plan } from "@/schema/super-admin/plan.schema"
  
export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>(initialPlans)

  const toggleVisibility = (id: string) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, visibleOnSite: !p.visibleOnSite }
          : p
      )
    )
  }

  return (
    <div className="p-8 space-y-5">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Plans</h1>

        <Button className="gap-2 px-5 h-10">
          <Plus className="size-4" />
          Add New Plan
        </Button>
      </div>

      {/* Table */}
      <PlansTable
        plans={plans}
        toggleVisibility={toggleVisibility}
      />
    </div>
  )
}