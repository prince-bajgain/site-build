"use client"

import { useState } from "react"
import SuperAdminClientsTable from "@/components/super-admin/client/super-admin-clients-table"
import { toast } from "sonner"
import { clients as initialClients } from "@/lib/super-admin/client.data"
import { Client } from "@/schema/super-admin/client.schema"

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients)

  const handleEditSave = (updated: Client) => {
    setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
    toast.success("Client updated successfully")
  }

  const handleSuspend = (id: string) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Cancelled" } : c))
    )
    toast.success("Account suspended successfully")
  }

  return (
    <div className="flex flex-col gap-6">
      <SuperAdminClientsTable 
        clients={clients} 
        onEdit={handleEditSave} 
        onSuspend={handleSuspend} 
      />
    </div>
  )
}
