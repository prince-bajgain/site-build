import SuperAdminClientsTable from "@/components/super-admin/super-admin-clients-table"

export default function ClientsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Clients</h1>
      </div>
      <SuperAdminClientsTable />
    </div>
  )
}

