import AuthTitle from "@/app/(auth)/components/auth-titles";
import ForgotForm from "@/app/(auth)/components/forget-form";

export default function ForgotPage() {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <AuthTitle type="reset" />
            <ForgotForm />
        </div>
    );
}
