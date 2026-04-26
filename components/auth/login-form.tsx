"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { GoogleLoginButton } from "./google-button";
import { LoginSchema, LoginFormValues } from "@/schema/auth/login.schema";
import { AuthTitles } from "@/utils/authTitles";
import { useLogin } from "@/hooks/auth/useLogin";

const LoginForm = () => {
    const { handleLogin, loading } = useLogin();
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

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
                    <div className="w-full border-t border-neutral-6" />
                </div>
                <div className="relative flex justify-center">
                    <span className="bg-background px-3 text-sm font-medium text-neutral-8">Or</span>
                </div>
            </div>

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

            {/* Password Field */}
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Password
                </label>
                <div className="relative">
                    <input
                        {...register("password")}
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className={`w-full border ${errors.password ? 'border-danger-6' : 'border-borderfield'} bg-inputfield px-4 py-3 pr-12 text-base text-neutral-10 placeholder:text-neutral-6 focus:outline-none focus:ring-1 focus:ring-neutral-10 transition-colors`}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-7 transition-colors hover:text-neutral-10"
                    >
                        {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                    </button>
                </div>
                {errors.password && (
                    <p className="mt-1 text-xs text-danger-7">{errors.password.message}</p>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div className="mb-4 rounded border border-danger-3 bg-danger-1 p-3 text-sm text-danger-8">
                    {error}
                </div>
            )}

            <div className="flex items-center justify-between mb-3 text-sm">
                {/* <label className="flex items-center cursor-pointer group">
                    <input
                        {...register("remember")}
                        type="checkbox"
                        className="h-4 w-4 cursor-pointer rounded border border-neutral-5 accent-primary-6"
                    />
                    <span className="ml-2 text-neutral-10 transition-colors group-hover:text-neutral-11">Remember me</span>
                </label> */}
                <Link
                    href="/forgot-password"
                    className="text-primary-7 font-small"
                >
                    Forgot Password?
                </Link>
            </div>
            {/* Login Button */}
            <button
                type="submit"
                disabled={loading}
                className="mb-4 w-full bg-primary-7 py-3 font-semibold text-white transition-all hover:bg-primary-8 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]"
            >
                {loading ? "Logging in..." : loginData.buttonValue}
            </button>
           

            {/* Sign Up Link */}
            {/* <p className="text-center text-sm text-neutral-8">
                Don&apos;t have an account?{" "}
                <Link
                    href="/register"
                    className="font-bold text-primary-6 decoration-2 underline-offset-4 hover:underline"
                >
                    Create an account
                </Link>
            </p> */}
        </form>
    );
};

export default LoginForm;
