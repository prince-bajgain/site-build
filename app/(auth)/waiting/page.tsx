import AuthTitle from "@/components/auth/auth-titles";
import Image from "next/image";

type WaitingPageProps = {
	searchParams?: Promise<{ email?: string }>;
};

export default async function WaitingPage({ searchParams }: WaitingPageProps) {
	const resolvedSearchParams = await searchParams;
	const email = resolvedSearchParams?.email?.trim();

	return (
		<div className="mx-auto w-full max-w-2xl">
			<AuthTitle type="waiting" />

			<div className="p-5 text-center sm:p-6">
				<div className="mx-auto mb-4 w-fit">
					<Image
						src="/auth/waiting.png"
						alt="Waiting for reset password email"
						width={180}
						height={180}
						priority
					/>
				</div>

				{email ? (
					<p className="text-sm text-neutral-8 sm:text-base">
						We sent the reset link to <span className="font-medium text-neutral-10">{email}</span>.
					</p>
				) : (
					<p className="text-sm text-neutral-8 sm:text-base">
						We sent the reset link to your email address.
					</p>
				)}
			</div>
		</div>
	);
}
