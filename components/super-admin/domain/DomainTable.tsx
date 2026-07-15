"use client";

import { useState } from "react";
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
  const [page, setPage] = useState(1);
  const { data: clientResponse } = useGetClient(page);

  const allClients = clientResponse?.data || [];
  const totalPages = clientResponse?.totalPages || 0;

  // Filter clients with valid frontend domain
  const filteredClients = allClients.filter(
    (client: any) => client.frontend_domain && client.frontend_domain.trim() !== "",
  );

  return (
    <div className="bg-white border border-gray-200 rounded-sm">
      <Table className="w-full cursor-pointer">
        {/* HEADER */}
        <TableHeader>
          <TableRow className="bg-neutral-2 hover:bg-neutral-2 border-b border-gray-100 px-2">
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8">
              Client ID
            </TableHead>
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8">
              Client Name
            </TableHead>
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8">
              Email
            </TableHead>
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8">
              Frontend Domain
            </TableHead>
            <TableHead className="text-[13px] p-3 font-semibold text-neutral-8">
              Last Updated
            </TableHead>
          </TableRow>
        </TableHeader>

        {/* BODY */}
        <TableBody>
          {filteredClients.length > 0 ? (
            filteredClients.map((domain: any, index: any) => (
              <TableRow
                key={domain.id}
                className={cn(
                  "hover:bg-neutral-2 transition-colors",
                  index < filteredClients.length - 1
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
                  {domain.email}
                </TableCell>
                <TableCell className="p-3 text-[14px] text-neutral-11">
                  <a
                    href={
                      domain.frontend_domain.startsWith("http")
                        ? domain.frontend_domain
                        : `https://${domain.frontend_domain}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-6 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {domain.frontend_domain}
                  </a>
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
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}