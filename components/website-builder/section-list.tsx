'use client';

import { useEffect, useState } from 'react';
import { GripVertical, Trash2, Plus, Eye } from 'lucide-react';

interface Section {
  id: string;
  name: string;
  type: string;
}

interface SectionListProps {
  sections: Section[];
  selectedSectionId?: string;
  onSectionSelect: (section: Section) => void;
  onAddSection: () => void;
  onDeleteSection: (id: string) => void;
}

export default function SectionList({
  sections,
  selectedSectionId,
  onSectionSelect,
  onAddSection,
  onDeleteSection,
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
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="no-scrollbar flex-1 min-h-0 space-y-2 overflow-y-auto pr-1">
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
                ? 'border-blue-700 bg-blue-800 text-white'
                : 'border-border bg-background hover:bg-muted'
            }`}
          >
            <GripVertical
              className={`w-4 h-4 ${
                selectedSectionId === section.id
                  ? 'text-blue-200'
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
                  ? 'text-blue-200'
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
                    ? 'text-blue-200'
                    : 'text-destructive'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={onAddSection}
        className="shrink-0 flex items-center justify-center gap-2 p-3 border-2 border-dashed border-blue-300 rounded-md hover:border-blue-500 transition-colors text-sm font-medium text-blue-700 hover:text-blue-800"
      >
        <Plus className="w-4 h-4" />
        Add New Section
      </button>
    </div>
  );
}
