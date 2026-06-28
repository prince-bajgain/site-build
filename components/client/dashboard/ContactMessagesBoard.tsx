"use client";

import { useMemo, useState } from "react";

import {
    Mail,
    Search,
} from "lucide-react";

import {
    ContactMessages,
    ContactMessage,
} from "@/schema/client/dashboard/contact-message.schema";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

type ContactMessagesBoardProps = {
    messages?: ContactMessages;
    isLoading?: boolean;
    setSearch: any,
    search: string,
};

export function ContactMessagesBoard({
    messages,
    isLoading,
    search,
    setSearch
}: ContactMessagesBoardProps) {
    // const [search, setSearch] = useState("");
    const [searchString, setSearchString] = useState("");

    const handleSearch = () => {
        if(!searchString) return;

        setSearch(searchString);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(!searchString) return;

        if(e.key === "Enter"){
            setSearch(searchString)
        }
    }

    const formatDate = (date: string) => {
        try {
            return new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            });
        } catch {
            return date;
        }
    };

    const filteredMessages = useMemo(() => {
        if (!messages) return [];


        return messages.filter((item) => {
            return (
                item.name.toLowerCase()||
                item.email.toLowerCase() ||
                item.message.toLowerCase()
            );
        });
    }, [messages]);

    if (isLoading) {
        return (
            <Card className="flex min-h-0 flex-1 gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
                <CardHeader className="border-b border-border/40 py-3">
                    <div className="flex items-center gap-2">
                        <CardTitle className="text-xl font-semibold">
                            Contact Messages
                        </CardTitle>

                        <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
                            Loading...
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
                    <div className="space-y-2 p-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div
                                key={i}
                                className="h-10 rounded bg-neutral-3 animate-pulse"
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="flex min-h-0 flex-1 gap-2 rounded-none border border-border/35 py-0 shadow-none ring-0">
            <CardHeader className="border-b border-border/40 py-3">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-2">
                        <CardTitle className="text-xl font-semibold">
                            Contact Messages
                        </CardTitle>

                        <Badge className="h-6 rounded-none bg-primary-6 px-2 text-xs font-medium text-white">
                            {filteredMessages.length}{" "}
                            {filteredMessages.length === 1
                                ? "Message"
                                : "Messages"}
                        </Badge>
                    </div>

                    <div className="relative min-w-0 flex-1 sm:w-80">
                        <Search className="cursor-pointer absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" onClick={handleSearch}/>

                        <Input
                            placeholder="Search by name, email or message..."
                            className="h-9 rounded-none border-border/40 bg-card pl-9 text-sm"
                            value={searchString}
                            onChange={(e) => setSearchString(e.target.value)}
                            onKeyDown={(e)=>handleKeyDown(e)}
                        />
                    </div>
                </div>
            </CardHeader>

            <CardContent className="min-h-0 flex-1 overflow-x-auto px-0 pb-0">
                {!filteredMessages.length ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <Mail className="mb-3 size-10 text-muted-foreground" />

                        <h3 className="text-base font-semibold">
                            No contact messages
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Messages submitted from your contact form will
                            appear here.
                        </p>
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow className="border-border/40">
                                <TableHead className="pl-6 py-2 text-xs">
                                    Name
                                </TableHead>

                                <TableHead className="px-4 py-2 text-xs">
                                    Email
                                </TableHead>

                                <TableHead className="px-4 py-2 text-xs">
                                    Message
                                </TableHead>

                                <TableHead className="px-4 py-2 text-xs">
                                    Received
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {filteredMessages.map((item: ContactMessage) => (
                                <TableRow
                                    key={item.id}
                                    className="border-border/30 transition-colors hover:bg-muted/30"
                                >
                                    <TableCell className="pl-6 py-3 font-medium">
                                        {item.name}
                                    </TableCell>

                                    <TableCell className="px-4 py-3">
                                        <a
                                            href={`mailto:${item.email}`}
                                            className="text-primary hover:underline"
                                        >
                                            {item.email}
                                        </a>
                                    </TableCell>

                                    <TableCell className="max-w-md px-4 py-3">
                                        <div
                                            className="max-w-md truncate"
                                            title={item.message}
                                        >
                                            {item.message}
                                        </div>
                                    </TableCell>

                                    <TableCell className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                        {formatDate(item.created_at)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}