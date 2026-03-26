"use client";

import { useState } from "react";
import Link from "next/link";
import { EyeClosed, EyeIcon } from "lucide-react";
import { useLogin } from "@/app/(auth)/hooks/useLogin";
import { useGoogleLogin } from "@/app/(auth)/hooks/useGoogleLogin";
import { AuthTitles } from "@/utils/authTitles";
import { LoginSchema } from "@/schema/auth/login.schema";
import { z } from "zod";

const LoginForm = () => {
    const { handleLogin, loading, error } = useLogin();
    useGoogleLogin();

    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        username: "",
        password: "",
        remember: false,
    });

    const [formErrors, setFormErrors] = useState<{ username?: string; password?: string }>({});

    const redirectToGoogle = () => {
        const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
        if (!clientId) {
            console.error("Google Client ID is not defined");
            return;
        }

        const redirectUri = `${window.location.origin}/login`;
        const scope = "openid profile email";
        const responseType = "id_token";
        const nonce = Math.random().toString(36).substring(2);

        const authUrl =
            `https://accounts.google.com/o/oauth2/v2/auth?` +
            `client_id=${encodeURIComponent(clientId)}&` +
            `redirect_uri=${encodeURIComponent(redirectUri)}&` +
            `response_type=${encodeURIComponent(responseType)}&` +
            `scope=${encodeURIComponent(scope)}&` +
            `nonce=${encodeURIComponent(nonce)}&` +
            `prompt=select_account`;

        window.location.href = authUrl;
    };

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
            <div className="space-y-3 mb-6">
                <button
                    type="button"
                    onClick={redirectToGoogle}
                    className="w-full border border-[#5f5f5f] bg-transparent py-3 px-4 text-left text-sm sm:text-base leading-none text-[#222] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                >
                    Continue with Google
                </button>
                <button
                    type="button"
                    className="w-full border border-[#5f5f5f] bg-transparent py-3 px-4 text-left text-sm sm:text-base leading-none text-[#222] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                >
                    Continue with Apple
                </button>
                <button
                    type="button"
                    className="w-full border border-[#5f5f5f] bg-transparent py-3 px-4 text-left text-sm sm:text-base leading-none text-[#222] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                >
                    Continue with Facebook
                </button>
            </div>

            <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#7a7a7a]" />
                </div>
                <div className="relative flex justify-center">
                    <span className="px-3 bg-white text-2xl sm:text-3xl leading-none text-[#333]">Or</span>
                </div>
            </div>

            <div className="mb-4">
                <label className="block text-lg sm:text-2xl leading-none text-[#202020] mb-2">
                    Email Address
                </label>
                <input
                    value={form.username}
                    onChange={(e) => {
                        const value = e.target.value;
                        setForm({ ...form, username: value });
                        validateField('username', value);
                    }}
                    onBlur={(e) => validateField('username', e.target.value)}
                    placeholder="youthit@gmail.com"
                    className="w-full border border-[#555] rounded-none bg-transparent px-4 py-3 text-base sm:text-xl text-[#222] focus:outline-none"
                />
                {formErrors.username && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.username}</p>
                )}
            </div>

            <div className="mb-4 relative">
                <div className="flex items-end justify-between mb-2">
                    <label className="block text-lg sm:text-2xl leading-none text-[#202020]">
                        Password
                    </label>
                    <Link
                        href="/forgot-password"
                        className="text-xs sm:text-sm text-[#1f4ca9] hover:underline"
                    >
                        Forgot Password?
                    </Link>
                </div>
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
                        placeholder="youthit12345"
                        className="w-full border border-[#555] rounded-none bg-transparent px-4 py-3 pr-12 text-base sm:text-xl text-[#222] focus:outline-none"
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

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className={`w-full bg-[#0d2f9e] text-white py-3 text-lg sm:text-2xl leading-none font-medium hover:bg-[#0a2887] transition-colors cursor-pointer ${loading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
            >
                {loading ? "Logging in..." : AuthTitles.login.buttonValue}
            </button>

            <p className="text-center text-sm sm:text-base text-[#333] mt-4">
                Don't have a account ?{" "}
                <Link
                    href="/register"
                    className="text-[#333] hover:underline"
                >
                    Create a account
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;