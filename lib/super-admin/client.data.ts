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
  },
  {
    id: "C002",
    name: "Luxury Inn",
    plan: "Pro",
    purchaseDate: "2025-02-10",
    expiryDate: "2026-02-10",
    amount: 12000,
    status: "Live",
  },
  {
    id: "C003",
    name: "Mountain View Resort",
    plan: "Starter",
    purchaseDate: "2024-01-01",
    expiryDate: "2025-01-01",
    amount: 8000,
    status: "Expired",
  },
];