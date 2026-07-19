"use client";

import { useState } from "react";
import { Search, Download, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import BrokersTable from "@/components/super-admin/broker/broker-table";

import { useBrokers } from "@/hooks/super-admin/broker";
import { useDebounce } from "@/hooks/useDebounce";

type DateRangeValue = "week" | "month" | "year";

export default function BrokersPage() {
    const router = useRouter();

    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(searchQuery, 400);

    const { data, isLoading } = useBrokers();

    const brokers = data?.data ?? [];
    const totalPages = data?.total_pages ?? 1;
    const currentPage = data?.current_page ?? 1;
    const totalCount = data?.count ?? 0;

    const handleEditSave = () => {
        toast.success("Broker updated successfully");
    };

    const handleDelete = (id: number) => {
        // TODO: Replace with useDeleteBroker mutation
        console.log("Delete broker:", id);

        toast.success("Broker deleted successfully");
    };

    const handleExport = () => {
        if (brokers.length === 0) {
            toast.error("No brokers to export");
            return;
        }

        const headers = [
            "Broker ID",
            "Full Name",
            "Username",
            "Email",
            "Phone",
            "Address",
            "Client ID",
            "Status",
            "Joined Date",
        ];

        const rows = brokers.map((broker) => [
            broker.id,
            broker.full_name,
            broker.username,
            broker.email,
            broker.phone,
            broker.address,
            broker.client,
            broker.is_active ? "Active" : "Inactive",
            new Date(broker.date_joined).toLocaleDateString(),
        ]);

        const csv = [headers, ...rows]
            .map((row) => row.join(","))
            .join("\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "brokers.csv";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        toast.success("Brokers exported successfully");
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-col gap-4">
                {/* Header */}
                <div className="flex flex-col gap-3 px-1 py-2 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                    {/* Title */}
                    <div className="flex items-center justify-between gap-3 lg:justify-start">
                        <div>
                            <h1 className="text-lg font-semibold text-[#101828]">
                                Brokers
                            </h1>

                            <p className="text-sm text-gray-500">
                                Total Brokers:{" "}
                                <span className="font-semibold">
                                    {totalCount}
                                </span>
                            </p>
                        </div>

                        {/* Mobile Add Button */}
                        <Button
                            onClick={() =>
                                router.push("/superadmin/brokers/new")
                            }
                            size="sm"
                            className="h-9 rounded-sm bg-primary-6 hover:bg-primary-7 lg:hidden"
                        >
                            <Plus className="mr-1 h-4 w-4" />
                            Add Broker
                        </Button>
                    </div>

                    {/* Search */}
                    <div className="relative w-full lg:max-w-sm lg:flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />

                        <Input
                            placeholder="Search broker..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setPage(1);
                            }}
                            className="h-9 rounded-sm pl-10 shadow-none"
                        />
                    </div>

                    {/* Right Controls */}
                    <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
                        {/* Desktop Add */}
                        <Button
                            onClick={() =>
                                router.push("/superadmin/brokers/new")
                            }
                            className="hidden h-9 rounded-sm bg-primary-6 hover:bg-primary-7 lg:inline-flex"
                        >
                            <Plus className="mr-1 h-4 w-4" />
                            Add Broker
                        </Button>

                        {/* Export */}
                        <Button
                            onClick={handleExport}
                            variant="outline"
                            className="h-9 rounded-sm"
                        >
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="flex h-80 items-center justify-center rounded-sm border bg-white">
                            <div className="text-center">
                                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-primary-6 border-t-transparent" />
                                <p className="text-sm text-gray-500">
                                    Loading brokers...
                                </p>
                            </div>
                        </div>
                    ) : (
                        <BrokersTable
                            brokers={brokers}
                            onEdit={handleEditSave}
                            onDelete={handleDelete}
                            page={currentPage}
                            setPage={setPage}
                            totalPages={totalPages}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}