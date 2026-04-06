"use client";

import dynamic from "next/dynamic";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import "suneditor/dist/css/suneditor.min.css";

const SunEditor = dynamic(
  async () => {
    // Patch core suneditor exports before loading the react wrapper to avoid iframe helper errors
    try {
      const suneditor = await import("suneditor");
      const suneditorCore = (suneditor as any).default;

      // Patch the prototype if it exists
      if (suneditorCore && suneditorCore.prototype) {
        if (typeof suneditorCore.prototype._iframeAutoHeight !== "function") {
          suneditorCore.prototype._iframeAutoHeight = function () {
            // Empty function to prevent errors
            return null;
          };
        }
      }

      // Also patch all exported values
      const values = Object.values(suneditor as any);
      values.forEach((v: any) => {
        try {
          if (typeof v === "function" && v.prototype) {
            // ensure _iframeAutoHeight exists to avoid runtime calls failing
            if (typeof v.prototype._iframeAutoHeight !== "function") {
              v.prototype._iframeAutoHeight = function () {
                return null;
              };
            }
          }
        } catch (e) {
          // ignore per-item patch failures
        }
      });

      // Global defensive patch: some builds reference global SUNEDITOR
      try {
        const g: any = (globalThis as any);
        const candidates = [g.SUNEDITOR, g.suneditor, (g as any)?.window?.SUNEDITOR, (g as any)?.window?.suneditor];
        candidates.forEach((c: any) => {
          if (c && c.prototype && typeof c.prototype._iframeAutoHeight !== "function") {
            c.prototype._iframeAutoHeight = function () { return null; };
          }
        });

        // Create a global stub if missing to satisfy calls inside react wrapper
        if (!g.SUNEDITOR) {
          const Stub: any = function () { };
          Stub.prototype._iframeAutoHeight = function () { return null; };
          g.SUNEDITOR = Stub;
        }
        if (!g.suneditor) {
          const Stub2: any = function () { };
          Stub2.prototype._iframeAutoHeight = function () { return null; };
          g.suneditor = Stub2;
        }
      } catch (e) {
        // ignore
      }
    } catch (e) {
      // ignore if suneditor package shape changes or import fails
      console.warn("Failed to patch suneditor:", e);
    }
    return import("suneditor-react");
  },
  { ssr: false }
);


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
  const editorRef = useRef<any>(null);
  const changeTimerRef = useRef<number | null>(null);

  // Keep editor contents in sync when `value` prop changes
  useEffect(() => {
    try {
      if (editorRef.current && typeof value === "string") {
        const current = String(
          editorRef.current?.editor?.getContents?.() ?? ""
        ).trim();
        const next = String(value ?? "").trim();
        if (current !== next) {
          // setContents is available on the underlying suneditor instance
          editorRef.current?.editor?.setContents(next);
        }
      }
    } catch (e) {
      // ignore
    }
  }, [value]);

  // Cleanup any pending debounce timer on unmount
  useEffect(() => {
    return () => {
      if (changeTimerRef.current) {
        window.clearTimeout(changeTimerRef.current);
      }
    };
  }, []);

  return (
    <div className={cn("mb-6", className)}>
      {label && (
        <Label className="mb-2 block text-xs font-semibold uppercase text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Label>
      )}
      <div
        className={cn("rounded-lg border bg-white", error && "border-red-500")}
      >
        <SunEditor
          getSunEditorInstance={(instance: any) => {
            // store instance so we can call setContents when `value` updates
            // also defensively patch missing iframe helper (some suneditor builds may omit it)
            try {
              if (
                instance &&
                typeof instance._iframeAutoHeight !== "function"
              ) {

                instance._iframeAutoHeight = () => { };
              }
            } catch (e) {
              // ignore
            }
            editorRef.current = { editor: instance };
          }}
          onChange={(val: string) => {
            // debounce to reduce re-renders while typing and avoid jerky behavior
            try {
              if (changeTimerRef.current)
                window.clearTimeout(changeTimerRef.current);
            } catch (e) { }
            // 150ms debounce (tweakable)
            changeTimerRef.current = window.setTimeout(() => onChange(String(val)), 150);
          }}
          placeholder={placeholder}
          setOptions={{
            height:
              typeof minHeight === "number"
                ? `${minHeight}px`
                : minHeight !== undefined
                  ? String(minHeight)
                  : "200px",
            minHeight:
              typeof minHeight === "number"
                ? `${minHeight}px`
                : minHeight !== undefined
                  ? String(minHeight)
                  : "200px",
            resizingBar: true,
            showPathLabel: false,
            iframe: false,
            charCounter: false,
            buttonList: [
              [
                "undo",
                "redo",
                "bold",
                "italic",
                "underline",
                "strike",
                "align",
                "list",
                "formatBlock",
                "blockquote",
                "link",
                "image",
                "removeFormat",
              ],
            ],
          }}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
