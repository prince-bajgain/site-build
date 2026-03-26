import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AuthTitle from "@/app/(auth)/components/auth-titles";
import LoginForm from "@/app/(auth)/components/login-form";

export default function LoginPage() {
    return (
        <div className="w-full max-w-md md:max-w-lg mx-auto">
            <Link
                href="/home"
                className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 hover:text-primary transition-colors mb-3"
            >
                <ArrowLeft size={16} />
                Back to Home
            </Link>
            <AuthTitle />
            <LoginForm />
        </div>
    );
}
