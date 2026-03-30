"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GoogleLoginButton } from "./google-button";
import { LoginSchema, LoginFormValues } from "@/schema/auth/login.schema";
import { AuthTitles } from "@/utils/authTitles";
import { useLogin } from "@/app/(auth)/hooks/useLogin";

const LoginForm = () => {
    const { handleLogin, loading } = useLogin();
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
            remember: false,
        },
    });

    const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
        setError("");
        const result = await handleLogin(data);

        if (!result.success) {
            const serverError = typeof result.error === "string" ? result.error : "Login failed";
            setError(serverError);
        }
    };

    const loginData = AuthTitles.login;

    return (
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            <GoogleLoginButton />
            
            {/* Divider */}
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#999]" />
                </div>
                <div className="relative flex justify-center">
                    <span className="px-3 bg-white text-[#666] text-sm font-medium">Or</span>
                </div>
            </div>

            {/* Email Field */}
            <div className="mb-4">
                <label className="block text-base font-medium text-[#333] mb-2">
                    Email Address
                </label>
                <input
                    {...register("email")}
                    type="email"
                    placeholder="youthit@gmail.com"
                    className={`w-full border ${errors.email ? 'border-red-500' : 'border-[#333]'} bg-white px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                )}
            </div>

            {/* Password Field */}
            <div className="mb-4">
                <label className="block text-base font-medium text-[#333] mb-2">
                    Password
                </label>
                <input
                    {...register("password")}
                    type="password"
                    placeholder="••••••••"
                    className={`w-full border ${errors.password ? 'border-red-500' : 'border-[#333]'} bg-white px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333] transition-colors`}
                />
                {errors.password && (
                    <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded border border-red-100">
                    {error}
                </div>
            )}

            {/* Login Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1e3a8a] text-white py-3 font-semibold hover:bg-[#1e3a8a]/90 transition-all mb-4 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
            >
                {loading ? "Logging in..." : loginData.buttonValue}
            </button>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mb-6 text-sm">
                <label className="flex items-center cursor-pointer group">
                    <input
                        {...register("remember")}
                        type="checkbox"
                        className="w-4 h-4 border border-[#ccc] rounded cursor-pointer accent-[#1e3a8a]"
                    />
                    <span className="ml-2 text-[#333] group-hover:text-black transition-colors">Remember me</span>
                </label>
                <Link
                    href="/forgot-password"
                    className="text-[#1e3a8a] hover:underline font-medium decoration-2 underline-offset-4"
                >
                    Forgot Password?
                </Link>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-[#666]">
                Don&apos;t have an account?{" "}
                <Link
                    href="/register"
                    className="text-[#1e3a8a] font-bold hover:underline decoration-2 underline-offset-4"
                >
                    Create an account
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;
