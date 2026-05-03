import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"

export default function TermsValueSection(){
    return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Terms & Conditions
            </label>
            <SunEditorRichTextEditor
                value=""
                onChange={() => {}}
                placeholder="Write terms and conditions..."
            />
          </div>
        </div>
    )        
}