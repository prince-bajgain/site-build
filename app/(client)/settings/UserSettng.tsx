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
  "Booking Management",
  "Room Management",
  "Staff Management",
  "Plans & Billing",
  "Website Builder",
]

const roles = [
  { name: "Owner", defaultChecked: true },
  { name: "Receptionist", defaultChecked: false },
  { name: "Accountant", defaultChecked: true },
  { name: "Housekeeping", defaultChecked: true },
]

export function UserSetting() {
  return (
    <div className="radius-2 border border-gray-200 bg-white overflow-hidden">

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
                      className="data-[state=checked]:bg-primary-6 data-[state=unchecked]:bg-gray-300"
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
