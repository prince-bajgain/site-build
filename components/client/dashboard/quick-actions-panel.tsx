import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { QuickAction } from "@/lib/client/dashboard.data"

type QuickActionsPanelProps = {
  actions: QuickAction[]
}

export function QuickActionsPanel({ actions }: QuickActionsPanelProps) {
  return (
    <Card className="gap-3 rounded-none border border-border/35 py-3 shadow-none ring-0">
      <CardHeader className="pb-0 pt-3">
        <CardTitle className="text-xl font-semibold text-foreground">Quick Action</CardTitle>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {actions.map((action) => {
            const Icon = action.icon

            return (
              <button
                key={action.id}
                type="button"
                className="flex min-h-[96px] flex-col items-center justify-center gap-3 rounded-none border border-border/40 bg-card px-3 py-4 transition-colors hover:bg-muted"
              >
                <span className="flex size-8 items-center justify-center rounded-none border border-primary-2/50 bg-primary-1 text-primary-6">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium text-neutral-9">{action.label}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
