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
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"
import Pagination from "@/components/common/pagination"
import { ViewBrokerDialog } from "./broker-view"
import { EditClientDialog } from "./broker-edit"
import { Broker } from "@/schema/broker/broker.schema"

interface Props {
  brokers: Broker[];
  onEdit: (updated: Broker) => void;
  onDelete: (id: number) => void;
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
}

export default function BrokersTable({
  brokers,
  onEdit,
  onDelete,
  page,
  setPage,
  totalPages,
}: Props) {
  const [viewBroker, setViewBroker] =
    useState<Broker | null>(null);

  const [editBroker, setEditBroker] =
    useState<Broker | null>(null);

  const [deleteBroker, setDeleteBroker] =
    useState<Broker | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const handleBrokerSave = (updated: any) => {
    onEdit(updated)
    setEditBroker(updated)
  }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-sm">
        <Table className="text-center">
          <TableHeader className="bg-[#FAFAFA]">
            <TableRow>
              <TableHead className="text-center">Broker ID</TableHead>
              <TableHead className="text-left">Full Name</TableHead>
              <TableHead className="text-center">Username</TableHead>
              <TableHead className="text-center">Email</TableHead>
              <TableHead className="text-center">Phone</TableHead>
              <TableHead className="text-center">Client ID</TableHead>
              <TableHead className="text-center">Joined</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center w-16">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {brokers.length > 0 ? (
              brokers.map((broker) => (
                <TableRow
                  key={broker.id}
                  className="hover:bg-gray-50"
                >
                  <TableCell className="text-center">
                    {broker.id}
                  </TableCell>

                  <TableCell className="text-left">
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {broker.full_name}
                      </span>

                      <span className="text-xs text-gray-500">
                        {broker.address}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="text-center">
                    {broker.username}
                  </TableCell>

                  <TableCell className="text-center">
                    {broker.email}
                  </TableCell>

                  <TableCell className="text-center">
                    {broker.phone}
                  </TableCell>

                  <TableCell className="text-center">
                    #{broker.client}
                  </TableCell>

                  <TableCell className="text-center">
                    {new Date(
                      broker.date_joined
                    ).toLocaleDateString()}
                  </TableCell>

                  <TableCell className="text-center">
                    <StatusBadge
                      status={
                        broker.is_active
                          ? "active"
                          : "inactive"
                      }
                    />
                  </TableCell>

                  <TableCell className="text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            setViewBroker(broker)
                          }
                          className="cursor-pointer"
                        >
                          View Details
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() =>
                            setEditBroker(broker)
                          }
                          className="cursor-pointer"
                        >
                          Edit Broker
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          className="cursor-pointer text-red-600 focus:text-red-600"
                          onClick={() => {
                            setDeleteBroker(broker);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          Delete Broker
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="h-64"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
                      <Database className="h-6 w-6 text-gray-400" />
                    </div>

                    <h3 className="text-sm font-semibold">
                      No Brokers Available
                    </h3>

                    <p className="text-xs text-gray-400">
                      No brokers match your current
                      filters.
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
      <ViewBrokerDialog
        open={!!viewBroker}
        broker={viewBroker}
        onClose={() => setViewBroker(null)}
      />

      <EditClientDialog
        key={editBroker?.id}
        open={!!editBroker}
        broker={editBroker}
        onClose={() => setEditBroker(null)}
        onSave={handleBrokerSave}
      />

      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        itemName={deleteBroker?.full_name || "this broker"}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeleteBroker(null);
        }}
        onConfirm={() => {
          if (deleteBroker) {
            onDelete(deleteBroker.id);
            setDeleteDialogOpen(false);
            setDeleteBroker(null);
          }
        }}
      />
    </>
  )
}