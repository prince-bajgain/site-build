import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import { useState } from "react"
import { AddNewRoomModal } from "@/components/client/rooms/contents/modals/add-new-room"

interface RoomsSearchBarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
}

export function RoomsSearchBar({
  searchTerm,
  onSearchChange,
}: RoomsSearchBarProps) {
    
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
   
    const handleButtonClick = () => {
        setIsAddModalOpen(true)
        return
    }

  return (
    <div className="flex gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search Room by Room No"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      <Button className="gap-2 bg-primary-6 hover:bg-primary-8" onClick={handleButtonClick}>
        <Plus className="size-4" />
        Add New Room
      </Button>
      <AddNewRoomModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  )
}
