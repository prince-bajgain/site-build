import { Client } from "@/schema/super-admin/client.schema";

export const clients: Client[] = [
  {
    id: "C001",
    name: "Hotel Everest",
    plan: "Starter",
    purchaseDate: "2025-01-01",
    expiryDate: "2026-01-01",
    amount: 5000,
    status: "Pending",
    phone: "9801010100",
    email: "abc@gmail.com"
  },
  {
    id: "C002",
    name: "Luxury Inn",
    plan: "Pro",
    purchaseDate: "2025-02-10",
    expiryDate: "2026-02-10",
    amount: 12000,
    status: "Live",
    phone: "9801010101",
    email: "def@gmail.com"
  },
  {
    id: "C003",
    name: "Mountain View Resort",
    plan: "Starter",
    purchaseDate: "2024-01-01",
    expiryDate: "2025-01-01",
    amount: 8000,
    status: "Expired",
    phone: "9801010102",
    email: "ghi@gmail.com"
  },
];