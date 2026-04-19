"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ChangePasswordSchema, ChangePasswordSchemaType } from "@/schema/auth/change-password.schema";
import { changePassword } from "@/services/auth/change-password.api";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/auth.slice";
import { AuthTitles } from "@/utils/authTitles";

const ChangePasswordForm = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ChangePasswordSchemaType>({
        resolver: zodResolver(ChangePasswordSchema),
        defaultValues: {
            old_password: "",
            new_password: "",
        },
    });

    const onSubmit: SubmitHandler<ChangePasswordSchemaType> = async (data) => {
        setError("");
        setLoading(true);

        try {
            const response = await changePassword(data);
            toast.success(response.message || "Password changed successfully");
            dispatch(logout());
            router.push("/login");
        } catch (submitError: unknown) {
            const apiError =
                (submitError as { response?: { data?: { message?: string } } })?.response?.data?.message;
            const fallbackError =
                (submitError as { message?: string })?.message || "Unable to change password. Please try again.";
            const message = apiError || fallbackError;
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const changePasswordData = AuthTitles.changePassword;

    return (
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    Old Password
                </label>
                <input
                    {...register("old_password")}
                    type="password"
                    placeholder="Enter your current password"
                    className={`w-full border ${errors.old_password ? "border-danger-6" : "border-borderfield"} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-10`}
                />
                {errors.old_password && (
                    <p className="mt-1 text-xs text-danger-7">{errors.old_password.message}</p>
                )}
            </div>

            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-neutral-9">
                    New Password
                </label>
                <input
                    {...register("new_password")}
                    type="password"
                    placeholder="Enter your new password"
                    className={`w-full border ${errors.new_password ? "border-danger-6" : "border-borderfield"} bg-inputfield px-4 py-3 text-base text-neutral-10 placeholder:text-neutral-6 transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-10`}
                />
                {errors.new_password && (
                    <p className="mt-1 text-xs text-danger-7">{errors.new_password.message}</p>
                )}
            </div>

            <p className="mb-4 text-xs text-neutral-7 sm:text-sm">
                Your new password must be at least 8 characters and include an uppercase letter, a number, and a special character.
            </p>

            {error && (
                <div className="mb-4 rounded border border-danger-3 bg-danger-1 p-3 text-sm text-danger-8">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="mb-4 w-full bg-secondary-4 py-3 font-semibold text-white transition-all hover:bg-secondary-5 disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]"
            >
                {loading ? "Changing password..." : changePasswordData.buttonValue}
            </button>
        </form>
    );
};

export default ChangePasswordForm;