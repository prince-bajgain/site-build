"use client"

import { useAppSelector } from "@/store/hooks"
import { Badge } from "@/components/ui/badge"

export default function PlansPage() {
  const { user } = useAppSelector((state) => state.authentication)

  const userType = user?.user_type || "N/A"
  const isActive = user?.is_active

  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <h1 className="text-2xl font-semibold text-foreground">Plans</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage subscription plans and billing here.
      </p>

      <div className="mt-6 border border-border rounded-lg p-5 bg-neutral-1/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-foreground">Current Plan Details</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your account is currently registered as <span className="font-semibold uppercase">{userType}</span>
            </p>
          </div>
          {isActive ? (
            <Badge className="bg-primary-1 text-primary-6 hover:bg-primary-1 border-none">Active</Badge>
          ) : (
            <Badge variant="secondary">Inactive</Badge>
          )}
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Account Name</p>
            <p className="font-medium mt-1">{user?.full_name || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-medium mt-1">{user?.email || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

