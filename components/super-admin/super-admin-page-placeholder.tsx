"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type PagePlaceholderProps = {
  title: string
  description?: string
}

export default function SuperAdminPagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Management Interface</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 size-16 rounded-full bg-muted flex items-center justify-center">
              <span className="text-2xl text-muted-foreground">?</span>
            </div>
            <h3 className="text-lg font-medium">Coming Soon</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              The {title.toLowerCase()} management interface is currently under development. 
              Check back soon for more updates!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
