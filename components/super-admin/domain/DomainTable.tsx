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

export function DomainTable() {
  const { data: clients = [] } = useGetClient()
  console.log("clients", clients)
  return (
    <Table className="text-center">
      <TableHeader>
        <TableRow className="bg-white hover:bg-white border-b border-gray-100 sha">
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[160px]">Client ID </TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3">Client Name</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3">Frontend Domain</TableHead>
          <TableHead className="text-center text-xs font-semibold text-gray-500 py-3 w-[140px]">Last Updated</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {clients.length > 0 ? (
          clients.map((domain, index) => (
            <TableRow
              key={domain.id}
              className={cn(
                "hover:bg-gray-50/60 transition-colors",
                index < clients.length - 1 ? "border-b border-gray-100" : "border-0"
              )}
            >
              <TableCell className="py-4 text-sm text-gray-800">{domain.id}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{domain.full_name}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{domain.frontend_domain ? domain.frontend_domain : "N/A"}</TableCell>
              <TableCell className="py-4 text-sm text-gray-500">{domain.purchaseDate}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center text-sm text-muted-foreground">
              No domains found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}