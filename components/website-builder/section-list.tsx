'use client';

import { useEffect, useState, useRef } from 'react';
import { GripVertical, Trash2, Plus, Eye } from 'lucide-react';

import type { Section } from '@/lib/website-builder/section';

interface SectionListProps {
  sections: Section[];
  selectedSectionId?: string;
  onSectionSelect: (section: Section) => void;
  onAddSection: () => void;
  onDeleteSection: (id: string) => void;
  addButtonLabel?: string;
}

export default function SectionList({
  sections,
  selectedSectionId,
  onSectionSelect,
  onAddSection,
  onDeleteSection,
  addButtonLabel = 'Add New Section',
}: SectionListProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [localSections, setLocalSections] = useState(sections);
  const dragImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalSections(sections);
  }, [sections]);

  const handleDragStart = (id: string, e: React.DragEvent) => {
    setDraggedItem(id);
    
    // Create a custom drag image
    const draggedSection = localSections.find(s => s.id === id);
    if (draggedSection && dragImageRef.current) {
      dragImageRef.current.textContent = draggedSection.name;
      e.dataTransfer!.setDragImage(dragImageRef.current, 0, 0);
    }
    
    e.dataTransfer!.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
  };

  const handleDrop = (targetId: string) => {
    if (draggedItem && draggedItem !== targetId) {
      const draggedIndex = localSections.findIndex((s) => s.id === draggedItem);
      const targetIndex = localSections.findIndex((s) => s.id === targetId);

      const newSections = [...localSections];
      const [draggedSection] = newSections.splice(draggedIndex, 1);
      newSections.splice(targetIndex, 0, draggedSection);

      setLocalSections(newSections);
    }
    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  return (
    <div className="flex h-full min-h-0 flex-col px-3 pt-3 pb-3">
      <div
        ref={dragImageRef}
        className="absolute -top-96 left-0 whitespace-nowrap rounded-md border border-primary-7 bg-primary-8 px-3 py-2 text-sm font-medium text-white shadow-lg"
      />
      
      <div className="no-scrollbar flex-1 min-h-0 overflow-y-auto pr-1">
        <div className="space-y-2">
          {localSections.map((section) => (
            <div
              key={section.id}
              draggable
              onDragStart={(e) => handleDragStart(section.id, e)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(section.id)}
              onDragEnd={handleDragEnd}
              onClick={() => onSectionSelect(section)}
              className={`flex items-center gap-2 rounded-md border p-3 transition-all group cursor-move ${
                draggedItem === section.id
                  ? 'opacity-50 scale-95 border-primary-7/50 shadow-md'
                  : selectedSectionId === section.id
                  ? 'border-primary-7 bg-primary-8 text-white shadow-sm'
                  : 'border-border bg-background/80 hover:bg-background'
              }`}
            >
              <GripVertical
                className={`w-4 h-4 flex-shrink-0 ${
                  draggedItem === section.id
                    ? 'text-muted-foreground/50'
                    : selectedSectionId === section.id
                    ? 'text-primary-2'
                    : 'text-muted-foreground'
                }`}
              />
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    draggedItem === section.id
                      ? 'text-foreground/50'
                      : selectedSectionId === section.id
                      ? 'text-white'
                      : 'text-foreground'
                  }`}
                >
                  {section.name}
                </p>
              </div>

              <Eye
                className={`w-4 h-4 flex-shrink-0 ${
                  draggedItem === section.id
                    ? 'text-muted-foreground/50'
                    : selectedSectionId === section.id
                    ? 'text-primary-2'
                    : 'text-muted-foreground'
                }`}
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteSection(section.id);
                }}
                className={`p-1 transition-opacity flex-shrink-0 ${
                  draggedItem === section.id
                    ? 'opacity-50 cursor-not-allowed'
                    : selectedSectionId === section.id
                    ? 'hover:bg-white/10'
                    : 'opacity-0 group-hover:opacity-100 hover:bg-destructive/10'
                }`}
                disabled={draggedItem === section.id}
              >
                <Trash2
                  className={`w-4 h-4 ${
                    draggedItem === section.id
                      ? 'text-destructive/50'
                      : selectedSectionId === section.id
                      ? 'text-primary-2'
                      : 'text-destructive'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={onAddSection}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-primary-3 bg-background/60 p-3 text-sm font-medium text-primary-7 transition-colors hover:border-primary-5 hover:bg-background/80 hover:text-primary-8"
        >
          <Plus className="h-4 w-4" />
          {addButtonLabel}
        </button>
      </div>
    </div>
  );
}
