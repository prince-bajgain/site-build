"use client";

import { useState } from "react";
import Link from "next/link";
import { GoogleLoginButton } from "./google-button";

const LoginForm = () => {
    const [form, setForm] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [formErrors, setFormErrors] = useState<{ email?: string; password?: string }>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const validateField = (name: string, value: string | boolean) => {
        const newErrors = { ...formErrors };
        
        if (name === "email") {
            if (!value) {
                newErrors.email = "Email is required";
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value as string)) {
                newErrors.email = "Please enter a valid email";
            } else {
                delete newErrors.email;
            }
        } else if (name === "password") {
            if (!value) {
                newErrors.password = "Password is required";
            } else if ((value as string).length < 6) {
                newErrors.password = "Password must be at least 6 characters";
            } else {
                delete newErrors.password;
            }
        }
        
        setFormErrors(newErrors);
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        validateField("email", form.email);
        validateField("password", form.password);
        
        if (!form.email || !form.password) return;
        
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 1000); //LOGIC baki xa 
    };

    return (
        <form className="w-full" onSubmit={onSubmit}>
            <GoogleLoginButton/>
            {/* Divider */}
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#999]" />
                </div>
                <div className="relative flex justify-center">
                    <span className="px-3 bg-white text-[#666] text-sm">Or</span>
                </div>
            </div>

            {/* Email Field */}
            <div className="mb-4">
                <label className="block text-base font-medium text-[#333] mb-2">
                    Email Address
                </label>
                <input
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                        const value = e.target.value;
                        setForm({ ...form, email: value });
                    }}
                    onBlur={(e) => validateField("email", e.target.value)}
                    placeholder="youthit@gmail.com"
                    className="w-full border border-[#333] bg-white px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333]"
                />
                {formErrors.email && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.email}</p>
                )}
            </div>

            {/* Password Field */}
            <div className="mb-4">
                <label className="block text-base font-medium text-[#333] mb-2">
                    Password
                </label>
                <input
                    type="password"
                    value={form.password}
                    onChange={(e) => {
                        const value = e.target.value;
                        setForm({ ...form, password: value });
                    }}
                    onBlur={(e) => validateField("password", e.target.value)}
                    placeholder="youthit12345"
                    className="w-full border border-[#333] bg-white px-4 py-3 text-base text-[#333] placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#333]"
                />
                {formErrors.password && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.password}</p>
                )}
            </div>

            {/* Error message */}
            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">
                    {error}
                </div>
            )}

            {/* Login Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1e3a8a] text-white py-3 font-medium hover:bg-[#1e3a8a]/90 transition-colors mb-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {loading ? "Logging in..." : "Log In"}
            </button>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mb-6 text-sm">
                <label className="flex items-center">
                    <input
                        type="checkbox"
                        checked={form.remember}
                        onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                        className="w-4 h-4 border border-[#ccc] rounded cursor-pointer"
                    />
                    <span className="ml-2 text-[#333]">Remember me</span>
                </label>
                <Link
                    href="/forgot-password"
                    className="text-[#1e3a8a] hover:underline font-medium"
                >
                    Forgot Password?
                </Link>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-[#666]">
                Don&apos;t have an account?{" "}
                <Link
                    href="/register"
                    className="text-[#1e3a8a] font-medium hover:underline"
                >
                    Create an account
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;
