"use client"

import { useState } from "react"
import { Database, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/super-admin/super-admin-status-badge"
import Pagination from "@/components/common/pagination"
import { ViewClientDialog } from "./broker-client-view"
import { EditClientDialog } from "./broker-client-edit"
import { ClientListItem } from "@/hooks/super-admin/client"

interface Props {
    clients: ClientListItem[]
    onEdit: (updated: ClientListItem) => void
    page: number
    setPage: (page: number) => void
    totalPages: number
}

export default function BrokerClientsTable({
    clients,
    onEdit,
    page,
    setPage,
    totalPages,
}: Props) {
    const [viewClient, setViewClient] = useState<ClientListItem | null>(null)
    const [editClient, setEditClient] = useState<ClientListItem | null>(null)

    const handleClientSave = (updated: any) => {
        onEdit(updated)
        setEditClient(updated)
    }

    return (
        <>
            <div className="bg-white border border-gray-200 rounded-sm">
                <Table className="text-center">
                    <TableHeader className="bg-[#FAFAFA]">
                        <TableRow>
                            <TableHead className="text-center">Client ID</TableHead>
                            <TableHead className="text-left">Client Name</TableHead>
                            <TableHead className="text-center">Email</TableHead>
                            <TableHead className="text-center">Purchase Date</TableHead>
                            <TableHead className="text-center">Expiry Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-center w-16">Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {clients.length > 0 ? (
                            clients.map((client) => (
                                <TableRow key={client.id} className="hover:bg-gray-50">

                                    <TableCell className="text-center text-sm text-gray-900">
                                        {client.id}
                                    </TableCell>

                                    <TableCell className="text-left">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-sm text-gray-900">
                                                {client?.full_name || client.name || "—"}
                                            </span>
                                        </div>
                                    </TableCell>

                                    <TableCell className="text-center text-sm text-gray-900">
                                        {client.email || "—"}
                                    </TableCell>

                                    <TableCell className="text-center text-sm text-gray-900">
                                        {client.template?.name || "—"}
                                    </TableCell>


                                    <TableCell className="text-center text-sm text-gray-900">
                                        {client.purchaseDate || "—"}
                                    </TableCell>

                                    <TableCell className="text-center text-sm text-gray-900">
                                        {client.expire_date || client.expiryDate || "—"}
                                    </TableCell>

                                    <TableCell className="text-right text-sm font-medium text-gray-900">
                                        Rs {Number(client.amount ?? 0).toLocaleString()}
                                    </TableCell>

                                    <TableCell className="text-center">
                                        <StatusBadge status={client.is_active ? "active" : "inactive"} />
                                    </TableCell>

                                    <TableCell className="text-center">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="size-4" />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    className="cursor-pointer"
                                                    onClick={() => setViewClient(client)}
                                                >
                                                    View Details
                                                </DropdownMenuItem>

                                                <DropdownMenuItem
                                                    className="cursor-pointer"
                                                    onClick={() => setEditClient(client)}
                                                >
                                                    Edit Client
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>

                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} className="h-64">
                                    <div className="flex flex-col items-center justify-center text-center gap-2">
                                        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100">
                                            <Database className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <h3 className="text-sm font-semibold text-gray-900">
                                            No Clients Available
                                        </h3>
                                        <p className="text-xs text-gray-400">
                                            No clients match your current filters.
                                        </p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                {totalPages > 1 && (
                    <div className="p-4 border-t border-gray-200 flex items-center justify-center">
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            {/* Dialogs */}
            <ViewClientDialog
                open={!!viewClient}
                client={viewClient}
                onClose={() => setViewClient(null)}
            />

            <EditClientDialog
                key={editClient?.id}
                open={!!editClient}
                client={editClient}
                onClose={() => setEditClient(null)}
                onSave={handleClientSave}
            />
        </>
    )
}