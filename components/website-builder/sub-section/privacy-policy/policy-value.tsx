import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text";

type PolicyValueSectionProps = {
  content: string;
  onContentChange: (value: string) => void;
  isLoading?: boolean;
};

export default function PolicyValueSection({
  content,
  onContentChange,
  isLoading,
}: PolicyValueSectionProps) {
  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Privacy Policy
        </label>
        {isLoading ? (
          <div className="rounded-md border border-border p-4 text-sm text-muted-foreground">
            Loading privacy policy...
          </div>
        ) : (
          <SunEditorRichTextEditor
            value={content}
            onChange={onContentChange}
            placeholder="Write a privacy policy..."
          />
        )}
      </div>
    </div>
  );
}