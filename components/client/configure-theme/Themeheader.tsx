import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Palette,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface ThemeHeaderProps {
  isSaving: boolean;
  onSave: () => void;
  onReset: () => void;
}

export default function ThemeHeader({
  isSaving,
  onSave,
  onReset,
}: ThemeHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="flex items-center gap-2 font-sans text-3xl font-bold tracking-tight">
          <Palette className="h-8 w-8 text-primary" />
          Design Engine
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Fine-tune global semantic design variables mapping to your core user
          components.
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Reset Confirmation Dialog */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-10 border-border bg-card text-xs"
            >
              <RefreshCw className="mr-2 h-3.5 w-3.5" />
              Reset Defaults
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent className="sm:max-w-md">
            <AlertDialogHeader>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-7 w-7 text-destructive" />
              </div>

              <AlertDialogTitle className="text-center text-xl">
                Reset Theme?
              </AlertDialogTitle>

              <AlertDialogDescription className="text-center text-sm leading-6">
                This will restore all design, colors and theme settings back to their default
                values.
                <br />
                <br />
                <span className="font-medium text-foreground">
                  Any unsaved customizations will be lost.
                </span>
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>
                Cancel
              </AlertDialogCancel>

              <AlertDialogAction
                onClick={onReset}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Yes, Reset Theme
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Save Button */}
        <Button
          onClick={onSave}
          disabled={isSaving}
          className="h-10 w-full bg-primary text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98] sm:w-auto"
        >
          {isSaving ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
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