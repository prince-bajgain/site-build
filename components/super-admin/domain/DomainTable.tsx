"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { cn } from "@/lib/utils"
import { useGetClient } from "@/hooks/super-admin/client"
import { Database } from "lucide-react"

export function DomainTable() {
  const { data: clients = [] } = useGetClient()

  return (
    <div className="">
      <Table className="w-full cursor-pointer">
        
        {/* HEADER */}
        <TableHeader>
          <TableRow className="bg-neutral-2 hover:bg-neutral-2 border-b border-gray-100 px-2">
            <TableHead className="text-xs p-5 font-semibold text-neutral-8 py-3">
              Client ID
            </TableHead>
            <TableHead className="text-xs p-5 font-semibold text-neutral-8 py-3">
              Client Name
            </TableHead>
            <TableHead className="text-xs p-5 font-semibold text-neutral-8 py-3">
              Frontend Domain
            </TableHead>
            <TableHead className="text-xs p-5 font-semibold text-neutral-8 py-3">
              Last Updated
            </TableHead>
          </TableRow>
        </TableHeader>

        {/* BODY */}
        <TableBody>
          {clients.length > 0 ? (
            clients.map((domain, index) => (
              <TableRow
                key={domain.id}
                className={cn(
                  "hover:bg-neutral-2 transition-colors",
                  index < clients.length - 1
                    ? "border-b border-gray-100"
                    : ""
                )}
              >
                <TableCell className="p-5  text-[12px] font-semibold text-neutral-11">
                  {domain.id}
                </TableCell>

                <TableCell className="p-5 text-[12px] font-semibold text-neutral-11">
                  {domain.full_name}
                </TableCell>

                <TableCell className="p-5 text-[12px] font-semibold text-neutral-11">
                  {domain.frontend_domain || "N/A"}
                </TableCell>

                <TableCell className="p-5 text-[12px] font-semibold text-neutral-11">
                  {domain.purchaseDate}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="h-60">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <Database className="w-6 h-6 text-gray-400" />
                  </div>

                  <h3 className="text-sm font-semibold text-neutral-11">
                    No Domain Available
                  </h3>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>

      </Table>
    </div>
  )
}