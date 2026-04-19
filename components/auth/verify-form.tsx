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
            router.push(`/change-password?email=${encodeURIComponent(email)}`);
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
                <h1 className="mb-1 text-3xl font-semibold text-neutral-11 sm:text-4xl">Check your mail</h1>
                <p className="wrap-break-word text-xs text-neutral-8 sm:text-sm">{subtitle}</p>
            </div>

            <div className="mb-5 grid w-full grid-cols-[repeat(3,minmax(0,1fr))_12px_repeat(3,minmax(0,1fr))] items-center gap-2 sm:gap-3">
                {otp.slice(0, 3).map((value, index) => (
                    <input
                        key={`otp-${index}`}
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
                        className="h-9 w-full rounded border border-neutral-5 text-center text-sm font-semibold text-neutral-11 focus:border-primary-6 focus:outline-none focus:ring-2 focus:ring-primary-6/20 sm:h-10 sm:text-base"
                    />
                ))}

                <span className="block h-px w-2 justify-self-center bg-neutral-5" />

                {otp.slice(3).map((value, offset) => {
                    const index = offset + 3;
                    return (
                        <input
                            key={`otp-${index}`}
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
                            className="h-9 w-full rounded border border-neutral-5 text-center text-sm font-semibold text-neutral-11 focus:border-primary-6 focus:outline-none focus:ring-2 focus:ring-primary-6/20 sm:h-10 sm:text-base"
                        />
                    );
                })}
            </div>

            <div className="mb-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-neutral-9 sm:text-base">Didn't receive code ?</p>
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-sm font-medium text-primary-6 hover:text-primary-7 hover:underline disabled:opacity-60 sm:text-base cursor-pointer"
                >
                    {isResending ? "Resending..." : "Resend Code"}
                </button>
            </div>

            {error && <p className="mb-4 text-sm text-danger-7">{error}</p>}
            {resendMessage && <p className="mb-4 text-sm text-success-8">{resendMessage}</p>}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="w-full min-w-24 rounded bg-neutral-4 px-4 py-2 text-base font-medium text-neutral-11 hover:bg-neutral-5 sm:w-auto"
                >
                    Back
                </button>
                <button
                    type="submit"
                    disabled={isVerifying}
                    className="w-full min-w-24 rounded bg-secondary-4 px-4 py-2 text-base font-medium text-white hover:bg-secondary-5 disabled:opacity-60 sm:w-auto"
                >
                    {isVerifying ? "Verifying..." : "Continue"}
                </button>
            </div>

        </form>
    );
};

export default VerifyForm;
