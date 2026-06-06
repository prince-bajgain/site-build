import { Button } from "@/components/ui/button";
import { Palette, Save, RefreshCw, CheckCircle2 } from "lucide-react";

interface ThemeHeaderProps {
  isSaving: boolean;
  onSave: () => void;
  onReset: () => void;
}

export default function ThemeHeader({ isSaving, onSave, onReset }: ThemeHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6 border-border">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2 font-sans">
          <Palette className="h-8 w-8 text-primary" />
          Design Engine
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Fine-tune global semantic design variables mapping to your core user components.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="text-xs h-10 border-border bg-card"
        >
          <RefreshCw className="mr-2 h-3.5 w-3.5" />
          Reset Defaults
        </Button>

        <Button
          onClick={onSave}
          disabled={isSaving}
          className="w-full sm:w-auto shadow-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all active:scale-[0.98] h-10"
        >
          {isSaving ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4 text-success-6" />
              Theme Context Saved
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Publish Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}