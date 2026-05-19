import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text";

type TermsValueSectionProps = {
  content: string;
  onContentChange: (value: string) => void;
  isLoading?: boolean;
};

export default function TermsValueSection({
  content,
  onContentChange,
  isLoading,
}: TermsValueSectionProps) {
  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Terms & Conditions
        </label>
        {isLoading ? (
          <div className="rounded-md border border-border p-4 text-sm text-muted-foreground">
            Loading terms and conditions...
          </div>
        ) : (
          <SunEditorRichTextEditor
            value={content}
            onChange={onContentChange}
            placeholder="Write terms and conditions..."
          />
        )}
      </div>
    </div>
  );
}