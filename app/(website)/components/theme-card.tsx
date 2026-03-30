'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Edit2, Eye } from 'lucide-react'

interface ThemeCardProps {
  theme: {
    id: string
    name: string
    description: string
    image: string
  }
  isSelected: boolean
  onSelect: () => void
}

export default function ThemeCard({ theme, isSelected, onSelect }: ThemeCardProps) {
  const [showActions, setShowActions] = useState(false)

  return (
    <div
      className={`rounded-lg border transition-all cursor-pointer overflow-hidden ${
        isSelected
          ? 'border-primary bg-primary/5'
          : 'border-border hover:border-primary/50 bg-card'
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      onClick={onSelect}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted group">
        <Image
          src={theme.image}
          alt={theme.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Action Buttons Overlay */}
        {showActions && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 animate-in fade-in duration-200">
            <button
              className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md font-medium transition-colors"
              onClick={(e) => {
                e.stopPropagation()
              }}
            >
              <Edit2 className="w-4 h-4" />
              Edit Site
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 bg-background text-foreground hover:bg-muted rounded-md font-medium transition-colors"
              onClick={(e) => {
                e.stopPropagation()
              }}
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground">{theme.name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{theme.description}</p>
      </div>
    </div>
  )
}
