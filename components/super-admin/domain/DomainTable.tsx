import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import type { Domain } from "@/schema/super-admin/domain.schema"
import { DnsBadge, SslBadge } from "./DnsBadge"

interface DomainTableProps {
  domains: Domain[]
}

export function DomainTable({ domains }: DomainTableProps) {
  return (
    <Table className="text-center">
      <TableHeader>
        <TableRow className="bg-white hover:bg-white border-b border-gray-100 sha">
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[160px]">Client</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3">Subdomain</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3">Custom Domain</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[120px]">DNS Status</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[120px]">SSL Status</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[140px]">Last Updated</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {domains.length > 0 ? (
          domains.map((domain, index) => (
            <TableRow
              key={domain.id}
              className={cn(
                "hover:bg-gray-50/60 transition-colors",
                index < domains.length - 1 ? "border-b border-gray-100" : "border-0"
              )}
            >
              <TableCell className="py-4 text-sm text-gray-800">{domain.client}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{domain.subdomain}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{domain.customDomain}</TableCell>
              <TableCell className="py-4">
                <DnsBadge status={domain.dnsStatus} />
              </TableCell>
              <TableCell className="py-4">
                <SslBadge status={domain.sslStatus} />
              </TableCell>
              <TableCell className="py-4 text-sm text-gray-500">{domain.lastUpdated}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="h-24 text-center text-sm text-muted-foreground">
              No domains found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}