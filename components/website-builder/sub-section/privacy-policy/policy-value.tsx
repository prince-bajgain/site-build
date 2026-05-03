import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"

export default function PolicyValueSection(){
    return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Privacy Policy
            </label>
            <SunEditorRichTextEditor
                value=""
                onChange={() => {}}
                placeholder="Write a privacy policy..."
            />
          </div>
        </div>
    )        
}