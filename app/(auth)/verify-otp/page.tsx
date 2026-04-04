import { Suspense } from "react";
import VerifyForm from "@/components/auth/verify-form";

export default function VerifyOtpPage() {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading verification form...</div>}>
                <VerifyForm />
            </Suspense>
        </div>
    );
}
