import AuthTitle from "@/components/auth/auth-titles";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
      console.log("LOGIN PAGE HIT");

    return (
        <div className="w-full max-w-md mx-auto">
            <AuthTitle type="login" />
            <LoginForm />
        </div>
    );
}
