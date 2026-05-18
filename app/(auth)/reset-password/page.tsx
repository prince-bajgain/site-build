"use client";

import { Suspense } from "react";
import AuthTitle from "@/components/auth/auth-titles";
import ChangePasswordForm from "@/components/auth/reset-password-form";

export default function ChangePasswordPage() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <AuthTitle type="ResetPassword" />
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Loading reset form...
          </div>
        }
      >
        <ChangePasswordForm />
      </Suspense>
    </div>
  );
}
