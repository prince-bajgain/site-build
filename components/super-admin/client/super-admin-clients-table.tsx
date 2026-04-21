"use client"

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
import { Client } from "@/schema/super-admin/client.schema"
import { useState } from "react"
import { ViewClientDialog } from "./super-admin-client-view"
import { EditClientDialog } from "./super-admin-client-edit"

interface Props {
  clients: Client[]
  onEdit: (updated: Client) => void
  onSuspend: (id: string) => void

  searchQuery: string
  selectedCategory: string
  currentPage: number
  setCurrentPage: (page: number) => void
}

export default function SuperAdminClientsTable({
  clients,
  onEdit,
  onSuspend,
  searchQuery,
  selectedCategory,
  currentPage,
  setCurrentPage,
}: Props) {
  const [viewClient, setViewClient] = useState<Client | null>(null)
  const [editClient, setEditClient] = useState<Client | null>(null)

  const itemsPerPage = 10

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory =
      selectedCategory === "All" || client.plan === selectedCategory

    return matchesSearch && matchesCategory
  })

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage)

  const paginatedClients = filteredClients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-sm">
        <Table className="text-center">
          <TableHeader className="bg-[#FAFAFA]">
            <TableRow>
              <TableHead className="text-center">Client ID</TableHead>
              <TableHead className="text-left">Client Name</TableHead>
              <TableHead className="text-center">Plan</TableHead>
              <TableHead className="text-center">Purchase Date</TableHead>
              <TableHead className="text-center">Expiry Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center w-16">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedClients.length > 0 ? (
              paginatedClients.map((client) => (
                <TableRow key={client.id} className="hover:bg-gray-50">
                  <TableCell className="text-center">{client.id}</TableCell>

                  <TableCell className="text-left font-medium">
                    {client.name}
                  </TableCell>

                  <TableCell className="text-center">{client.plan}</TableCell>
                  <TableCell className="text-center">{client.purchaseDate}</TableCell>
                  <TableCell className="text-center">{client.expiryDate}</TableCell>

                  <TableCell className="text-right font-medium">
                    Rs {client.amount.toLocaleString()}
                  </TableCell>

                  <TableCell className="text-center">
                    <StatusBadge status={client.status} />
                  </TableCell>

                  <TableCell className="text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setViewClient(client)}>
                          View Details
                        </DropdownMenuItem>

                        <DropdownMenuItem onClick={() => setEditClient(client)}>
                          Edit Client
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => onSuspend(client.id)}
                        >
                          Suspend Account
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="h-32">
                  <div className="flex flex-col items-center justify-center h-full text-center">

                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-4">
                      <Database className="w-6 h-6 text-gray-400" />
                    </div>

                    <h3 className="text-sm font-semibold text-gray-900">
                      No Clients Available
                    </h3>

                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Dialogs */}
      <ViewClientDialog
        open={!!viewClient}
        client={viewClient}
        onClose={() => setViewClient(null)}
      />

      <EditClientDialog
        open={!!editClient}
        client={editClient}
        onClose={() => setEditClient(null)}
        onSave={(updated) => {
          onEdit(updated)
          setEditClient(null)
        }}
      />
    </>
  )
}