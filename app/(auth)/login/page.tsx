import AuthTitle from "@/components/auth/auth-titles";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {

    return (
        <div className="w-full max-w-md mx-auto">
            <AuthTitle type="login" />
            <LoginForm />
        </div>
    );
}
