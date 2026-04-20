import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export function RoomsTopBar() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">Rooms</h1>
      <Button className="gap-2 bg-primary-6 hover:bg-primary-8">
        <Download className="size-4" />
        Export
      </Button>
    </div>
  )
}
