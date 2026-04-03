import AuthTitle from "@/components/auth/auth-titles";
import ForgotForm from "@/components/auth/forget-form";

export default function ForgotPage() {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <AuthTitle type="reset" />
            <ForgotForm />
        </div>
    );
}
