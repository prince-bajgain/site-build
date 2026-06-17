"use client"
import { Mail, User, Calendar } from "lucide-react"
import { ContactMessages } from "@/schema/client/dashboard/contact-message.schema"

type ContactMessagesBoardProps = {
    messages?: ContactMessages,
    isLoading?: boolean
}

export function ContactMessagesBoard({ messages, isLoading }: ContactMessagesBoardProps) {

    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            })
        } catch {
            return dateString
        }
    }

    if (isLoading) {
        return (
            <div className="flex flex-col divide-y divide-border/35 border border-border/35 rounded-none">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="p-4 space-y-3 bg-background"
                    >
                        <div className="flex items-center justify-between pb-2">
                            <div className="flex items-center gap-2">
                                <span className="flex size-6 items-center justify-center rounded-none bg-neutral-3 animate-pulse" />
                                <div className="h-4 w-24 bg-neutral-3 rounded animate-pulse" />
                            </div>
                            <div className="h-3 w-16 bg-neutral-3 rounded animate-pulse" />
                        </div>
                        <div className="space-y-2">
                            <div className="h-3 w-32 bg-neutral-3 rounded animate-pulse" />
                            <div className="space-y-1 pt-1">
                                <div className="h-3 w-full bg-neutral-3 rounded animate-pulse" />
                                <div className="h-3 w-[90%] bg-neutral-3 rounded animate-pulse" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    if (!messages || messages.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center border border-dashed border-border/60 py-12 text-center rounded-none">
                <Mail className="size-8 text-neutral-5 mb-2 stroke-[1.5]" />
                <p className="text-sm font-medium text-neutral-9">No messages found</p>
                <p className="text-xs text-neutral-6 mt-0.5">When users fill out your contact form, they will appear here.</p>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-4">
                <h2 className="text-xl font-semibold text-foreground">
                    Contact Messages Board
                </h2>
            </div>

            <div className="flex flex-col divide-y divide-border/35 border border-border/35 rounded-none">
                {messages.map((item) => (
                    <div
                        key={item.id}
                        className="p-4 flex flex-col space-y-3 bg-background animate-fade-in"
                    >
                        <div>
                            {/* Header Info */}
                            <div className="flex items-center justify-between pb-2 mb-3">
                                <div className="flex items-center gap-2 min-w-0">
                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-none bg-neutral-100 dark:bg-neutral-800">
                                        <User className="size-3.5 text-neutral-9" />
                                    </span>
                                    <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                                </div>
                                <div className="flex items-center gap-1 text-neutral-5 text-xs whitespace-nowrap shrink-0 ml-2">
                                    <Calendar className="size-3" />
                                    <span>{formatDate(item.created_at)}</span>
                                </div>
                            </div>

                            {/* Email Hook */}
                            <div className="flex items-center gap-1.5 text-xs text-neutral-5 mb-2.5">
                                <Mail className="size-3" />
                                <a
                                    href={`mailto:${item.email}`}
                                    className="hover:text-primary hover:underline truncate transition-colors"
                                >
                                    {item.email}
                                </a>
                            </div>

                            {/* Message Body Block */}
                            <p className="text-sm text-neutral-9 leading-relaxed bg-neutral-50/50 dark:bg-neutral-900/40 p-2.5 border border-border/20 rounded-none whitespace-pre-line">
                                "{item.message}"
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}