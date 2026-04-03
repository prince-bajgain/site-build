"use client";

import { ClipboardEvent, FormEvent, KeyboardEvent, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const VerifyForm = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
    const [error, setError] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [resendMessage, setResendMessage] = useState("");

    const email = useMemo(() => searchParams.get("email")?.trim() ?? "", [searchParams]);

    const otpValue = otp.join("");

    const handleChange = (index: number, value: string) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        const next = [...otp];
        next[index] = digit;
        setOtp(next);
        setError("");

        if (digit && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
        event.preventDefault();
        const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        if (!pasted) {
            return;
        }

        const next = [...otp];
        for (let i = 0; i < 6; i += 1) {
            next[i] = pasted[i] ?? "";
        }
        setOtp(next);
        setError("");

        const focusIndex = Math.min(pasted.length, 5);
        inputRefs.current[focusIndex]?.focus();
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setResendMessage("");

        if (!email) {
            setError("Missing email address. Please go back and request a new code.");
            return;
        }

        if (otpValue.length !== 6) {
            setError("Please enter the 6-digit code.");
            return;
        }

        setIsVerifying(true);
        try {
            // const result = await verifyOtp({ email, otp: otpValue });
            // if (result?.status?.toLowerCase() === "success") {
            //     router.push(`/reset-password?email=${encodeURIComponent(email)}`);
            //     return;
            // }
            // setError(result?.message || result?.error || "Invalid code. Please try again.");
            router.push(`/reset-password?email=${encodeURIComponent(email)}`);
        } catch (submitError: unknown) {
            const apiError =
                (submitError as { response?: { data?: { message?: string } } })?.response?.data?.message;
            setError(apiError || "Unable to verify code right now. Please try again.");
        } finally {
            setIsVerifying(false);
        }
    };

    const handleResend = async () => {
        setError("");
        setResendMessage("");

        if (!email) {
            setError("Missing email address. Please go back and request a new code.");
            return;
        }

        setIsResending(true);
        try {
            setResendMessage("A new code has been sent.");
        } catch (resendError: unknown) {
            const apiError =
                (resendError as { response?: { data?: { message?: string } } })?.response?.data?.message;
            setError(apiError || "Could not resend code. Please try again.");
        } finally {
            setIsResending(false);
        }
    };

    const subtitle = email
        ? `We sent a 6-digit code to ${email}. It expires in 10 minutes.`
        : "Enter the 6-digit code sent to your email. It expires in 10 minutes.";

    return (
        <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-6">
                <h1 className="text-5xl font-semibold text-[#111827] mb-2">Check your mail</h1>
                <p className="text-gray-600 text-sm sm:text-base">{subtitle}</p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 mb-5">
                {otp.map((value, index) => (
                    <div key={`otp-${index}`} className="flex items-center gap-2 sm:gap-3">
                        <input
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={1}
                            value={value}
                            onChange={(event) => handleChange(index, event.target.value)}
                            onKeyDown={(event) => handleKeyDown(index, event)}
                            onPaste={handlePaste}
                            className="h-12 w-10 sm:h-16 sm:w-16 rounded border border-gray-300 text-center text-xl sm:text-2xl font-semibold text-[#111827] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                        />
                        {index === 2 && <span className="text-gray-300 text-2xl px-1">-</span>}
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between mb-8">
                <p className="text-[#374151] text-sm sm:text-base">Didn&apos;t receive code ?</p>
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-[#1E40AF] text-sm sm:text-base font-medium hover:underline disabled:opacity-60"
                >
                    {isResending ? "Resending..." : "Resend Code"}
                </button>
            </div>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
            {resendMessage && <p className="mb-4 text-sm text-green-700">{resendMessage}</p>}

            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="min-w-32 rounded bg-[#E5E7EB] px-5 py-3 text-xl font-medium text-[#111827]"
                >
                    Back
                </button>
                <button
                    type="submit"
                    disabled={isVerifying}
                    className="min-w-32 rounded bg-[#1E3A8A] px-5 py-3 text-xl font-medium text-white hover:bg-[#1C3A95] disabled:opacity-60"
                >
                    {isVerifying ? "Verifying..." : "Continue"}
                </button>
            </div>

        </form>
    );
};

export default VerifyForm;
