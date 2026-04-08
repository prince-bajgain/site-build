import { Eye, Pencil, Trash2, Users } from "lucide-react"
import { Template } from "@/schema/super-admin/template.schema"
import { TemplateThumbnail } from "./template-tumbnail"

export function TemplateCard({
    template,
    onToggleVisible,
    onEdit,
    onDelete,
}: {
    template: Template
    onToggleVisible: (id: string) => void
    onEdit: (id: string) => void
    onDelete: (id: string) => void
}) {
    return (
        <div className="rounded-t-l border bg-white shadow-sm overflow-hidden flex flex-col">

            <TemplateThumbnail src={template.thumbnail} name={template.name} />

            <div className="p-2">
                <div className="flex justify-between mt-2 text-xs text-[#101828]">  
                    <h3 className="text-lg font-semibold text-[#101828]">{template.name}</h3>
                    <span className="flex items-center gap-1">
                        <Users className="size-3.5" />
                        {(template.usedBy / 1000).toFixed(1)}k
                    </span>
                </div>

                <div className="flex gap-4 justify-start mt-2 text-xs text-[#101828]">
                    <span>version: {template.version} .</span>
                    <span>Last Updated: {template.lastUpdated}</span>
                </div>
            </div>
            <div className="flex gap-2 px-4 pb-4">
                {/* Toggle */}
                <button
                    onClick={() => onToggleVisible(template.id)}
                    className={`flex-1 h-9 rounded-l border text-sm flex items-center justify-center gap-1.5 transition-colors ${
                        template.visible
                            ? "bg-blue-50/50 text-blue-600 border-blue-200 hover:bg-blue-50"
                            : "bg-gray-50/50 text-gray-500 border-gray-200 hover:bg-gray-50"
                    }`}
                >
                    <Eye className="size-4" />
                    {template.visible ? "Visible" : "Hidden"}
                </button>

                {/* Edit */}
                <button
                    onClick={() => onEdit(template.id)}
                    className="size-9 rounded-l border flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    <Pencil className="size-4" />
                </button>

                {/* Delete */}
                <button
                    onClick={() => onDelete(template.id)}
                    className="size-9 rounded-l border border-red-100 bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors"
                >
                    <Trash2 className="size-4" />
                </button>
            </div>
        </div>
    )
}