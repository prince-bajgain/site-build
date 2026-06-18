"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotSchema, ForgotSchemaType } from "@/schema/auth/forgot.schema";
import { AuthTitles } from "@/utils/authTitles";
import { issuePasswordResetLink } from "@/services/auth/forgot.api";
import { toast } from "sonner";

const ForgotForm = () => {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotSchemaType>({
        resolver: zodResolver(ForgotSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit: SubmitHandler<ForgotSchemaType> = async (data) => {
        setError("");
        setLoading(true);
        try {
            const response = await issuePasswordResetLink(data);
            toast.success(
                response.message || "We've sent a password reset link to your email address."
            );
            router.push(`/waiting?email=${encodeURIComponent(data.email)}`);
        } catch (submitError: unknown) {
            const apiError =
                (submitError as { response?: { data?: { message?: string } } })?.response?.data?.message;
            setError(apiError || "Unable to send reset code. Please try again.");
            toast.error(apiError || "Unable to send reset code. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const forgotData = AuthTitles.reset;

    return (
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>

            {/* Email Field */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Email Address
                </label>
                <input
                    {...register("email")}
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full border ${errors.email ? 'border-danger-6' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-danger-7">{errors.email.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="mb-4 w-full bg-primary-7 py-3 font-semibold text-white transition-all hover:bg-primary-8 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]"
            >
                {loading ? "Sending reset link..." : forgotData.buttonValue}
            </button>

            {error && (
                <p className="-mt-2 mb-2 text-sm text-danger-7">{error}</p>
            )}
           

       
        </form>
    );
};

export default ForgotForm;
