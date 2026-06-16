import { DashboardMetric } from "@/lib/client/dashboard.data";
import { useAppSelector } from "@/store/hooks";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";


type DashboardPrintLayoutProps = {
    metrics?: DashboardMetric[],
    isLoading?: boolean,
}


export default function DashboardPrintLayout({ metrics, isLoading }: DashboardPrintLayoutProps) {
    const user = useAppSelector((state) => state.authentication.user);
    return (
        <div className="p-6 bg-white text-xs text-gray-900">
            <header className="mb-4 flex items-start justify-between border-b border-gray-200 pb-3">
                <div>
                    {user && (
                        <div className="mb-2 text-[10px] leading-tight text-gray-700">
                            <div className="text-[11px] font-semibold">{user?.full_name}</div>
                            <div>{user?.email}</div>
                        </div>
                    )}
                    <h1 className="text-base font-semibold">Dashboard</h1>
                </div>
                <div className="text-right text-[10px] text-gray-600">
                    <div>Printed on: {new Date().toLocaleString()}</div>
                </div>
            </header>

            <section className="mb-4 rounded border border-gray-200 p-3 text-[11px]">
                <h2 className="mb-2 text-[12px] font-semibold text-gray-800">User Information</h2>
                <div className="grid grid-cols-1 gap-y-1 sm:grid-cols-2">
                    <div>
                        <span className="font-medium text-gray-600">Full Name: </span>
                        <span className="text-gray-900">{user?.full_name}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-600">Email: </span>
                        <span className="text-gray-900">{user?.email}</span>
                    </div>
                </div>
            </section>

            {isLoading ? <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                    <Card
                        key={i}
                        className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
                    >
                        <CardContent className="space-y-2.5">
                            <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-none bg-neutral-3 animate-pulse" />
                                <div className="h-4 w-24 bg-neutral-3 rounded animate-pulse" />
                            </div>
                            <div>
                                <div className="h-8 w-32 bg-neutral-3 rounded animate-pulse mb-2" />
                                <div className="h-3 w-24 bg-neutral-3 rounded animate-pulse" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </section> : <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {metrics?.map((metric) => {
                    const Icon = metric.icon

                    return (
                        <Card
                            key={metric.id}
                            className="gap-3 rounded-none border border-border/35 py-4 shadow-none ring-0"
                        >
                            <CardContent className="space-y-2.5">
                                <div className="flex items-center gap-2">
                                    <span
                                        className={cn(
                                            "flex size-7 items-center justify-center rounded-none",
                                            metric.iconImageSrc ? "bg-transparent" : metric.iconContainerClassName
                                        )}
                                    >
                                        {metric.iconImageSrc ? (
                                            <Image src={metric.iconImageSrc} alt={metric.label} width={16} height={16} className="size-4" />
                                        ) : (
                                            <Icon className={cn("size-4", metric.iconClassName)} />
                                        )}
                                    </span>
                                    <p className="text-sm font-medium text-neutral-9">{metric.label}</p>
                                </div>

                                <div>
                                    <p className="text-3xl font-semibold text-foreground">{metric.value}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </section>}






            <footer className="mt-6 border-t border-gray-200 pt-3 text-center text-[9px] text-gray-500">
                {user && <div className="mb-1">{user.full_name}</div>}
            </footer>
        </div>
    );
}