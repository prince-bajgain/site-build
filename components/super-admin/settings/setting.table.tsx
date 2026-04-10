"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"

const permissions = [
  "Dashboard & Analytics",
  "Client Management",
  "Plan Management",
  "Staff Management",
  "SEO",
  "Domain",
]

const roles = [
  { name: "Owner", defaultChecked: true },
  { name: "Manager", defaultChecked: false },
  { name: "Developer", defaultChecked: true },
  { name: "Support Technician", defaultChecked: true },
]

export function SettingTable() {
  return (
    <div className="rounded-sm border border-gray-200 bg-white shadow-sm overflow-hidden">

      <Table>
        <TableHeader className="bg-gray-50/60">
          <TableRow className="hover:bg-transparent border-b border-gray-200">

            {/* Permission column */}
            <TableHead className="w-[320px] px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Permissions
            </TableHead>

            {/* Role columns */}
            {roles.map((role) => (
              <TableHead
                key={role.name}
                className="text-center px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide"
              >
                {role.name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {permissions.map((permission, index) => (
            <TableRow
              key={permission}
              className="border-b border-gray-100 hover:bg-gray-50/40 transition-colors"
            >
              {/* Permission name */}
              <TableCell className="px-6 py-4 text-sm font-medium text-gray-700">
                {permission}
              </TableCell>

              {/* Switches */}
              {roles.map((role) => (
                <TableCell
                  key={`${permission}-${role.name}`}
                  className="text-center px-6 py-4"
                >
                  <div className="flex justify-center">
                    <Switch
                      defaultChecked={role.defaultChecked}
                      className="data-[state=checked]:bg-[#2B4BF2] data-[state=unchecked]:bg-gray-300"
                    />
                  </div>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
