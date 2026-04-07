"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"  
export default function TemplatesPage() {
    
  const [templates, setTemplates] = useState("")

//   const toggleVisibility = (id: string) => {
//     setTemplates((prev) =>
//       prev.map((p) =>
//         p.id === id
//           ? { ...p, visibleOnSite: !p.visibleOnSite }
//           : p
//       )
//     )
//   }

  return (
    <div className=" space-y-5">
      
      {/* Header */}
     <div className="flex justify-between items-center px-1.5">
        <h1 className="text-xl font-bold text-gray-900">Templates</h1>

        <Button className="gap-2 px-5 h-10">
          <Plus className="size-4" />
          Add New Template
        </Button>
      </div>

    </div>
  )
}