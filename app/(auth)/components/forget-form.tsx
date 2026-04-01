"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotSchema, ForgotSchemaType } from "@/schema/auth/forgot.schema";
import { AuthTitles } from "@/utils/authTitles";
import { useLogin } from "@/app/(auth)/hooks/useLogin";

const ForgotForm = () => {
    const { handleLogin, loading } = useLogin();
    const [error, setError] = useState("");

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
        const result = await handleLogin(data);

        if (!result.success) {
            const serverError = typeof result.error === "string" ? result.error : "Login failed";
            setError(serverError);
        }
    };

    const forgotData = AuthTitles.reset;

    return (
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>

            {/* Email Field */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-[#414651] mb-2">
                    Email Address
                </label>
                <input
                    {...register("email")}
                    type="email"
                    placeholder="Enter your email address"
                    className={`w-full border ${errors.email ? 'border-red-500' : 'border-borderfield'} bg-inputfield px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 font-semibold hover:bg-[#1e3a8a]/90 transition-all mb-4 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
            >
                {loading ? "Sending reset link..." : forgotData.buttonValue}
            </button>
           

       
        </form>
    );
};

export default ForgotForm;
