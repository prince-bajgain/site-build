"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { ResetPasswordSchema, ResetPasswordSchemaType } from "@/schema/auth/reset-password.schema";
import { resetPassword } from "@/services/auth/reset-password.api";
import { AuthTitles } from "@/utils/authTitles";

const ChangePasswordForm = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const token = searchParams.get("token")?.trim() ?? "";

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordSchemaType>({
        resolver: zodResolver(ResetPasswordSchema),
        defaultValues: {
            new_password: "",
            confirmPassword: "",
        },
    });

    const onSubmit: SubmitHandler<ResetPasswordSchemaType> = async (data) => {
        setError("");

        if (!token) {
            const tokenError = "Invalid or missing reset token. Please request a new reset link.";
            setError(tokenError);
            toast.error(tokenError);
            return;
        }

        setLoading(true);

        try {
            const response = await resetPassword({ new_password: data.new_password }, token);
            toast.success(response.message || "Password changed successfully");
            router.push("/login");
        } catch (submitError: unknown) {
            const apiError =
                (submitError as { response?: { data?: { message?: string } } })?.response?.data?.message;
            const fallbackError =
                (submitError as { message?: string })?.message || "Unable to change password. Please try again.";
            const message = apiError || fallbackError;
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const changePasswordData = AuthTitles.ResetPassword;

    return (
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    New Password
                </label>
                <div className="relative">
                    <input
                        {...register("new_password")}
                        type={showNewPassword ? "text" : "password"}
                        placeholder="Enter your new password"
                        className={`w-full border ${errors.new_password ? "border-danger-6" : "border-borderfield"} bg-inputfield px-4 py-3 pr-12 text-base text-neutral-10 placeholder:text-neutral-6 transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-10`}
                    />
                    <button
                        type="button"
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-7 transition-colors hover:text-neutral-10"
                    >
                        {showNewPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                    </button>
                </div>
                {errors.new_password && (
                    <p className="mt-1 text-xs text-danger-7">{errors.new_password.message}</p>
                )}
            </div>

            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Confirm New Password
                </label>
                <div className="relative">
                    <input
                        {...register("confirmPassword")}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter your new password"
                        className={`w-full border ${errors.confirmPassword ? "border-danger-6" : "border-borderfield"} bg-inputfield px-4 py-3 pr-12 text-base text-neutral-10 placeholder:text-neutral-6 transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-10`}
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-7 transition-colors hover:text-neutral-10"
                    >
                        {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-danger-7">{errors.confirmPassword.message}</p>
                )}
            </div>

            <p className="mb-4 text-xs text-neutral-7 sm:text-sm">
                Your new password must be at least 8 characters and include an uppercase letter, a number, and a special character.
            </p>

            {error && (
                <div className="mb-4 rounded border border-danger-3 bg-danger-1 p-3 text-sm text-danger-8">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="mb-4 w-full bg-primary-7 py-3 font-semibold text-white transition-all hover:bg-primary-8 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]"
            >
                {loading ? "Changing password..." : changePasswordData.buttonValue}
            </button>
        </form>
    );
};

export default ChangePasswordForm;