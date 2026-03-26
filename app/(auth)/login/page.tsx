import AuthTitle from "@/app/(auth)/components/auth-titles";
import LoginForm from "@/app/(auth)/components/login-form";

export default function LoginPage() {
    return (
        <div className="w-full max-w-md mx-auto">
            <AuthTitle type="login" />
            <LoginForm />
        </div>
    );
}
