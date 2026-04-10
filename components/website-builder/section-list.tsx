'use client';

import { useEffect, useState } from 'react';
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

  useEffect(() => {
    setLocalSections(sections);
  }, [sections]);

  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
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

  return (
    <div className="flex h-full min-h-0 flex-col px-3 pt-3 pb-3">
      <div className="no-scrollbar flex-1 min-h-0 overflow-y-auto pr-1">
        <div className="space-y-2">
          {localSections.map((section) => (
            <div
              key={section.id}
              draggable
              onDragStart={() => handleDragStart(section.id)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(section.id)}
              onClick={() => onSectionSelect(section)}
              className={`flex items-center gap-2 rounded-md border p-3 transition-colors group cursor-move ${
                selectedSectionId === section.id
                  ? 'border-primary-7 bg-primary-8 text-white'
                  : 'border-border bg-background/80 hover:bg-background'
              }`}
            >
              <GripVertical
                className={`w-4 h-4 ${
                  selectedSectionId === section.id
                    ? 'text-primary-2'
                    : 'text-muted-foreground'
                }`}
              />
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    selectedSectionId === section.id
                      ? 'text-white'
                      : 'text-foreground'
                  }`}
                >
                  {section.name}
                </p>
              </div>

              <Eye
                className={`w-4 h-4 ${
                  selectedSectionId === section.id
                    ? 'text-primary-2'
                    : 'text-muted-foreground'
                }`}
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteSection(section.id);
                }}
                className={`p-1 transition-opacity ${
                  selectedSectionId === section.id
                    ? 'hover:bg-white/10'
                    : 'opacity-0 group-hover:opacity-100 hover:bg-destructive/10'
                }`}
              >
                <Trash2
                  className={`w-4 h-4 ${
                    selectedSectionId === section.id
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
