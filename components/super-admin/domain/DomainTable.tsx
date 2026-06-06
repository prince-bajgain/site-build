"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/lib/utils";
import { useGetClient } from "@/hooks/super-admin/client";
import { Database } from "lucide-react";
import Pagination from "@/components/common/pagination";

export function DomainTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const { data: clients = [] } = useGetClient();

  // Filter clients with valid frontend domain
  const filteredClients = clients.filter(
    (client) => client.frontend_domain && client.frontend_domain.trim() !== "",
  );

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedClients = filteredClients.slice(startIndex, endIndex);

  useEffect(()=>{
    console.log("Paginated Clients",paginatedClients);
    
  },[paginatedClients])

  return (
    <div className="bg-white border border-gray-200 rounded-sm">
      <Table className="w-full cursor-pointer">
        {/* HEADER */}
        <TableHeader>
          <TableRow className="bg-neutral-2 hover:bg-neutral-2 border-b border-gray-100 px-2">
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8 ">
              Client ID
            </TableHead>

            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8 ">
              Client Name
            </TableHead>

            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8 ">
              Frontend Domain
            </TableHead>

            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8 ">
              Last Updated
            </TableHead>
          </TableRow>
        </TableHeader>

        {/* BODY */}
        <TableBody>
          {paginatedClients.length > 0 ? (
            paginatedClients.map((domain, index) => (
              <TableRow
                key={domain.id}
                className={cn(
                  "hover:bg-neutral-2 transition-colors",
                  index < paginatedClients.length - 1
                    ? "border-b border-gray-100"
                    : "",
                )}
              >
                <TableCell className="p-3 text-[14px] text-neutral-11">
                  {domain.id}
                </TableCell>

                <TableCell className="p-3 text-[14px] text-neutral-11">
                  {domain.full_name}
                </TableCell>

                <TableCell className="p-3 text-[14px] text-neutral-11">
                  {domain.frontend_domain}
                </TableCell>

                <TableCell className="p-3 text-[14px] text-neutral-11">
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

      {/* Pagination */}
      <div className="mt-4 p-2 border-t border-gray-200 flex items-center justify-center">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
