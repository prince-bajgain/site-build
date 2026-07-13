"use client";

import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <html>
      <body className="min-h-screen bg-gradient-to-br from-background via-background to-muted/40">
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

          {/* Background Glow */}
          <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute left-0 top-1/2 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative z-10 w-full max-w-xl rounded-3xl border border-border/60 bg-background/80 p-10 shadow-2xl backdrop-blur-xl">

            {/* Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>

            {/* Heading */}
            <div className="mt-8 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Something went wrong
              </h1>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                We couldn't load this page because an unexpected error occurred.
                Please try again. If the issue continues, contact your
                administrator.
              </p>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">

              <Button
                onClick={() => reset()}
                className="flex-1"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>

              <Button
                variant="outline"
                className="flex-1"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>

            </div>

            {/* Footer */}
            <div className="mt-8 rounded-xl bg-muted/50 px-4 py-3 text-center">
              <p className="text-xs text-muted-foreground">
                If this problem persists, please contact support or refresh the
                application later.
              </p>
            </div>

            {/* Development Only */}
            {process.env.NODE_ENV === "development" && (
              <details className="mt-6 rounded-lg border bg-muted/30 p-4 text-left">
                <summary className="cursor-pointer text-sm font-medium">
                  Error Details
                </summary>

                <pre className="mt-3 overflow-auto whitespace-pre-wrap text-xs text-destructive">
                  {error.message}
                  {"\n\n"}
                  {error.stack}
                </pre>
              </details>
            )}

          </div>
        </div>
      </body>
    </html>
  );
}