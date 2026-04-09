"use client";

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Code,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

interface RichTextToolbarProps {
  onBold?: () => void;
  onItalic?: () => void;
  onUnderline?: () => void;
  onStrikethrough?: () => void;
  onImage?: (url: string) => void;
  onH1?: () => void;
  onH2?: () => void;
  onH3?: () => void;
  onH4?: () => void;
  onH5?: () => void;
  onH6?: () => void;
  onAlignLeft?: () => void;
  onAlignCenter?: () => void;
  onAlignRight?: () => void;
  onAlignJustify?: () => void;
  onBulletList?: () => void;
  onNumberedList?: () => void;
  onCode?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  className?: string;
}

const ToolButton = ({
  icon: Icon,
  onClick,
  title,
  className,
  isSelected,
}: {
  icon: any;
  onClick?: () => void;
  title: string;
  className?: string;
  isSelected?: boolean;
}) => (
  <Button
    type="button"
    variant="ghost"
    size="sm"
    className={cn(
      "h-8 w-8 p-0 rounded-md transition-colors",
      isSelected ? "bg-neutral-4 text-neutral-11 hover:bg-neutral-5" : "hover:bg-neutral-3",
      className
    )}
    onClick={onClick}
    title={title}
  >
    <Icon className="h-4 w-4" />
  </Button>
);

const HeadingButton = ({
  level,
  onClick,
  isSelected,
}: {
  level: string;
  onClick?: () => void;
  isSelected?: boolean;
}) => (
  <Button
    type="button"
    variant="ghost"
    size="sm"
    className={cn(
      "h-8 px-2 py-0 text-xs font-bold rounded-full transition-colors",
      isSelected
        ? "bg-neutral-4 text-neutral-11 hover:bg-neutral-5"
        : "hover:bg-neutral-3"
    )}
    onClick={onClick}
    title={`Heading ${level}`}
  >
    {level}
  </Button>
);

export function RichTextToolbar({
  onBold,
  onItalic,
  onUnderline,
  onStrikethrough,
  onImage,
  onH1,
  onH2,
  onH3,
  onH4,
  onH5,
  onH6,
  onAlignLeft,
  onAlignCenter,
  onAlignRight,
  onAlignJustify,
  onBulletList,
  onNumberedList,
  onCode,
  onUndo,
  onRedo,
  className,
}: RichTextToolbarProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [activeHeading, setActiveHeading] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        onImage?.(url);
      };
      reader.readAsDataURL(file);
    }
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const handleHeadingClick = (level: string, callback?: () => void) => {
    setActiveHeading(level);
    callback?.();
  };

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1 border-b border-border bg-neutral-2 p-2",
        className
      )}
    >
      {/* Basic Formatting */}
      <ToolButton icon={Bold} onClick={onBold} title="Bold (Ctrl+B)" />
      <ToolButton icon={Italic} onClick={onItalic} title="Italic (Ctrl+I)" />
      <ToolButton icon={Underline} onClick={onUnderline} title="Underline (Ctrl+U)" />
      <ToolButton
        icon={Strikethrough}
        onClick={onStrikethrough}
        title="Strikethrough"
      />

      <div className="h-6 w-px bg-border" />

      {/* Image Upload */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
      <ToolButton
        icon={ImageIcon}
        onClick={() => imageInputRef.current?.click()}
        title="Insert Image"
      />

      <div className="h-6 w-px bg-border" />

      {/* Headings - Flat Layout */}
      <HeadingButton level="H1" isSelected={activeHeading === "H1"} onClick={() => handleHeadingClick("H1", onH1)} />
      <HeadingButton level="H2" isSelected={activeHeading === "H2"} onClick={() => handleHeadingClick("H2", onH2)} />
      <HeadingButton level="H3" isSelected={activeHeading === "H3"} onClick={() => handleHeadingClick("H3", onH3)} />
      <HeadingButton level="H4" isSelected={activeHeading === "H4"} onClick={() => handleHeadingClick("H4", onH4)} />
      <HeadingButton level="H5" isSelected={activeHeading === "H5"} onClick={() => handleHeadingClick("H5", onH5)} />
      <HeadingButton level="H6" isSelected={activeHeading === "H6"} onClick={() => handleHeadingClick("H6", onH6)} />

      <div className="h-6 w-px bg-border" />

      {/* Text Alignment */}
      <ToolButton icon={AlignLeft} onClick={onAlignLeft} title="Align Left" />
      <ToolButton icon={AlignCenter} onClick={onAlignCenter} title="Align Center" />
      <ToolButton icon={AlignRight} onClick={onAlignRight} title="Align Right" />
      <ToolButton icon={AlignJustify} onClick={onAlignJustify} title="Justify" />

      <div className="h-6 w-px bg-border" />

      {/* Lists */}
      <ToolButton icon={List} onClick={onBulletList} title="Bullet List" />
      <ToolButton
        icon={ListOrdered}
        onClick={onNumberedList}
        title="Numbered List"
      />

      <div className="h-6 w-px bg-border" />

      {/* Code */}
      <ToolButton icon={Code} onClick={onCode} title="Code" />

      <div className="h-6 w-px bg-border" />

      {/* Undo/Redo */}
      <ToolButton icon={Undo2} onClick={onUndo} title="Undo" />
      <ToolButton icon={Redo2} onClick={onRedo} title="Redo" />
    </div>
  );
}


