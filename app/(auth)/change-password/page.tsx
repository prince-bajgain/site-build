import AuthTitle from "@/components/auth/auth-titles";
import ChangePasswordForm from "@/components/auth/change-password-form";

export default function ChangePasswordPage() {
	return (
		<div className="mx-auto w-full max-w-2xl">
			<AuthTitle type="changePassword" />
			<ChangePasswordForm />
		</div>
	);
}
