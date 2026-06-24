"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function ReservationDetailsSkeleton() {
  return (
    <div className="space-y-6 p-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-64 rounded bg-muted" />
        <div className="h-4 w-40 rounded bg-muted" />
      </div>

      {[1, 2, 3, 4, 5].map((item) => (
        <Card key={item}>
          <CardHeader>
            <div className="h-6 w-48 rounded bg-muted" />
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="h-5 rounded bg-muted" />
              <div className="h-5 rounded bg-muted" />
              <div className="h-5 rounded bg-muted" />
              <div className="h-5 rounded bg-muted" />
            </div>
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <div className="h-6 w-40 rounded bg-muted" />
        </CardHeader>

        <CardContent className="flex gap-3">
          <div className="h-10 w-32 rounded bg-muted" />
          <div className="h-10 w-32 rounded bg-muted" />
          <div className="h-10 w-40 rounded bg-muted" />
        </CardContent>
      </Card>
    </div>
  );
}