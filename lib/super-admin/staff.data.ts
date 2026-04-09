import { StaffMember } from "@/schema/super-admin/staff.schema"

export const initialStaff: StaffMember[] = [
  {
    id: "1",
    userName: "John Doe",
    email: "john@example.com",
    role: "Owner",
    permissions: true,
  },
  {
    id: "2",
    userName: "Jane Smith",
    email: "jane@example.com",
    role: "Manager",
    permissions: true,
  },
  {
    id: "3",
    userName: "Bob Wilson",
    email: "bob@example.com",
    role: "Developer",
    permissions: true,
  },
  {
    id: "4",
    userName: "Alice Brown",
    email: "alice@example.com",
    role: "Support Technician",
    permissions: false,
  },
]