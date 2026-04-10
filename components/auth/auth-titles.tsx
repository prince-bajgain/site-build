import { AuthTitles } from "@/utils/authTitles";

interface AuthTitleProps {
    type?: keyof typeof AuthTitles;
}

export default function AuthTitle({ type = "login" }: AuthTitleProps) {
    const data = AuthTitles[type] || AuthTitles.login;
    const isReset = type === "reset";

    return (
        <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-neutral-10">{data.title}</h1>
            <p className={`text-neutral-8 ${isReset ? "sm:whitespace-nowrap" : ""}`}>{data.subtitle}</p>
        </div>
    );
}
