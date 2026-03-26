"use client";

import { useState } from "react";
import Link from "next/link";
import { EyeClosed, EyeIcon } from "lucide-react";
import { useLogin } from "@/app/(auth)/hooks/useLogin";
import { AuthTitles } from "@/utils/authTitles";
import { GoogleLoginButton } from "@/app/(auth)/components/google-button";
import { LoginSchema } from "@/schema/auth/login.schema";
import { z } from "zod";

const LoginForm = () => {
    const { handleLogin, loading, error } = useLogin();

    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        username: "",
        password: "",
        remember: false,
    });

    const [formErrors, setFormErrors] = useState<{ username?: string; password?: string }>({});

    const validateField = (name: string, value: string | boolean) => {
        try {
            const fieldSchema = LoginSchema.shape[name as keyof typeof LoginSchema.shape];
            if (fieldSchema) {
                fieldSchema.parse(value);
                setFormErrors(prev => {
                    const newErrors = { ...prev };
                    delete newErrors[name as keyof typeof newErrors];
                    return newErrors;
                });
            }
        } catch (error) {
            if (error instanceof z.ZodError) {
                setFormErrors(prev => ({ ...prev, [name]: error.issues[0].message }));
            }
        }
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = LoginSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors: { username?: string; password?: string } = {};
            result.error.issues.forEach((issue) => {
                const path = issue.path[0] as "username" | "password";
                if (path) fieldErrors[path] = issue.message;
            });
            setFormErrors(fieldErrors);
            return;
        }

        handleLogin(form);
    };

    return (
        <form className="w-full" onSubmit={onSubmit}>

            {/* Username */}
            <div className="mb-3 sm:mb-4">
                <label className="block text-sm sm:text-base text-[#151515] mb-1">
                    Email
                </label>
                <input
                    value={form.username}
                    onChange={(e) => {
                        const value = e.target.value;
                        setForm({ ...form, username: value });
                        validateField('username', value);
                    }}
                    onBlur={(e) => validateField('username', e.target.value)}
                    placeholder="Please enter the email"
                    className="w-full border rounded px-3 py-2 sm:py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                {formErrors.username && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.username}</p>
                )}
            </div>

            {/* Password */}
            <div className="mb-3 sm:mb-4 relative">
                <label className="block text-sm sm:text-base text-[#151515] mb-1">
                    Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={form.password}
                        onChange={(e) => {
                            const value = e.target.value;
                            setForm({ ...form, password: value });
                            validateField('password', value);
                        }}
                        onBlur={(e) => validateField('password', e.target.value)}
                        placeholder="Enter your password"
                        className="w-full border rounded px-3 py-2 sm:py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? (
                            <EyeClosed size={18} className="text-gray-400" />
                        ) : (
                            <EyeIcon size={18} className="text-gray-400" />
                        )}
                    </button>
                </div>
                {formErrors.password && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.password}</p>
                )}
            </div>

            <div className="flex justify-between items-center mb-4 sm:mb-6">
                <label className="flex items-center">
                    <input
                        type="checkbox"
                        checked={form.remember}
                        onChange={(e) => {
                            const checked = e.target.checked;
                            setForm({ ...form, remember: checked });
                            validateField('remember', checked);
                        }}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="ml-2 text-xs sm:text-sm text-[#151515]">Remember me</span>
                </label>
                <Link
                    href="/forgot-password"
                    className="text-xs sm:text-sm text-primary hover:underline"
                >
                    Forgot Password?
                </Link>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className={`w-full bg-primary text-white py-2 sm:py-3 font-medium hover:bg-primary/90 transition-colors cursor-pointer ${loading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
            >
                {loading ? "Logging in..." : AuthTitles.login.buttonValue}
            </button>

            <div className="relative my-2 ">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center">
                    <span className="px-2 bg-white text-gray-500 text-xs sm:text-sm">or</span>
                </div>
            </div>
            <div className="flex justify-center items-center w-full ">
                <div className="mb-4 xl:mb-6 w-full">
                    <GoogleLoginButton />
                </div>
            </div>
            <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                    href="/register"
                    className="text-primary font-medium hover:underline"
                >
                    Sign up
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;