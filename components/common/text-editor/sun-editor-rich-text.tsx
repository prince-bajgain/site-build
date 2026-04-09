"use client";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";
import { RichTextToolbar } from "@/components/common/text-editor/rich-text-toolbar";

export interface SunEditorRichTextEditorProps {
  label?: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  error?: string;
  minHeight?: number | string;
}

export function SunEditorRichTextEditor({
  label,
  value = "",
  onChange,
  placeholder = "Enter text here...",
  required = false,
  className,
  error,
  minHeight = 200,
}: SunEditorRichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(-1);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      const newHtml = editorRef.current.innerHTML;
      onChange(newHtml);

      // Add to history
      historyIndexRef.current++;
      historyRef.current = historyRef.current.slice(0, historyIndexRef.current);
      historyRef.current.push(newHtml);
    }
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const insertHeading = (level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") => {
    execCommand("formatBlock", `<${level}>`);
  };

  const insertBulletList = () => {
    execCommand("insertUnorderedList");
  };

  const insertNumberedList = () => {
    execCommand("insertOrderedList");
  };

  const insertImage = (url: string) => {
    const img = document.createElement("img");
    img.src = url;
    img.style.maxWidth = "300px";
    img.style.height = "auto";
    img.style.borderRadius = "0.375rem";
    img.style.marginRight = "0.5rem";
    img.style.marginBottom = "0.5rem";
    
    const range = window.getSelection()?.getRangeAt(0);
    if (range) {
      range.insertNode(img);
      // Move cursor after the image
      range.setStartAfter(img);
      range.collapse(true);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } else {
      editorRef.current?.appendChild(img);
    }
    handleInput();
  };

  const handleUndo = () => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      if (editorRef.current) {
        editorRef.current.innerHTML = historyRef.current[historyIndexRef.current];
        onChange(historyRef.current[historyIndexRef.current]);
      }
    }
  };

  const handleRedo = () => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      if (editorRef.current) {
        editorRef.current.innerHTML = historyRef.current[historyIndexRef.current];
        onChange(historyRef.current[historyIndexRef.current]);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/html") || e.clipboardData.getData("text/plain");
    document.execCommand("insertHTML", false, text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
      e.preventDefault();
      handleUndo();
    } else if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) {
      e.preventDefault();
      handleRedo();
    }
  };

  const minHeightValue =
    typeof minHeight === "number"
      ? `${minHeight}px`
      : minHeight !== undefined
        ? String(minHeight)
        : "200px";

  return (
    <div className={cn("mb-6", className)}>
      {label && (
        <Label className="mb-2 block text-xs font-semibold uppercase text-neutral-9">
          {label}
          {required && <span className="ml-1 text-danger-6">*</span>}
        </Label>
      )}
      <div
        className={cn(
          "overflow-hidden rounded-lg border",
          error ? "border-danger-6" : "border-border"
        )}
      >
        <RichTextToolbar
          onBold={() => execCommand("bold")}
          onItalic={() => execCommand("italic")}
          onUnderline={() => execCommand("underline")}
          onStrikethrough={() => execCommand("strikethrough")}
          onImage={insertImage}
          onH1={() => insertHeading("h1")}
          onH2={() => insertHeading("h2")}
          onH3={() => insertHeading("h3")}
          onH4={() => insertHeading("h4")}
          onH5={() => insertHeading("h5")}
          onH6={() => insertHeading("h6")}
          onAlignLeft={() => execCommand("justifyLeft")}
          onAlignCenter={() => execCommand("justifyCenter")}
          onAlignRight={() => execCommand("justifyRight")}
          onAlignJustify={() => execCommand("justifyFull")}
          onBulletList={insertBulletList}
          onNumberedList={insertNumberedList}
          onCode={() => execCommand("formatBlock", "<pre>")}
          onUndo={handleUndo}
          onRedo={handleRedo}
        />
        <div
          ref={editorRef}
          onInput={handleInput}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-label={label || "Rich text editor"}
          style={{
            minHeight: minHeightValue,
            height: minHeightValue,
          }}
          className={cn(
            "w-full overflow-auto p-4 font-sans text-base outline-none focus:outline-none whitespace-pre-wrap wrap-anywhere",
            "bg-background prose prose-sm max-w-none",
            "[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:my-3",
            "[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-2",
            "[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:my-2",
            "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:my-2",
            "[&_h5]:text-base [&_h5]:font-semibold [&_h5]:my-2",
            "[&_h6]:text-sm [&_h6]:font-semibold [&_h6]:my-1",
            "[&_ul]:list-disc [&_ul]:ml-6 [&_li]:my-1",
            "[&_ol]:list-decimal [&_ol]:ml-6 [&_ol>li]:my-1",
            "[&_pre]:bg-neutral-3 [&_pre]:p-3 [&_pre]:rounded [&_pre]:overflow-x-auto",
            "[&_a]:text-primary-6 [&_a]:underline [&_a:hover]:text-primary-8",
            "[&_strong]:font-bold",
            "[&_em]:italic"
          )}
          data-placeholder={placeholder}
        />
      </div>
      {error && <p className="mt-1 text-xs text-danger-7">{error}</p>}
    </div>
  );
}
