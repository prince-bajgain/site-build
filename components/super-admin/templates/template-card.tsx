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

            <div className="p-4">
                {/* Top Section */}
                <div className="flex items-start justify-between">
                    <h3 className="text-base font-semibold text-[#101828]">
                        {template.name}
                    </h3>

                    <span className="flex items-center border border-gray-200 rounded-sm px-2 py-1 gap-1 text-xs text-[#101828]">
                        <Users className="size-3.5" />
                        {(template.usedBy / 1000).toFixed(1)}k
                    </span>
                </div>

                {/* Meta Info */}
                <div className="flex gap-4 mt-1 text-xs text-gray-500">
                    <span>Version: {template.version}</span>
                    <span>Last Updated: {template.lastUpdated}</span>
                </div>
            </div>

            {/* Button Section */}
            <div className="flex gap-2 px-4 pb-4">
                <button
                    onClick={() => onToggleVisible(template.id)}
                    className={`flex-1 h-9 rounded-sm border text-sm flex items-center justify-center gap-1.5 transition-colors ${template.visible
                            ? "bg-[#F5F5F5] text-[#101828] border-[#F5F5F5] hover:bg-[#F5F5F5]"
                            : "bg-[#F5F5F5] text-[#101828] border-[#F5F5F5] hover:bg-[#F5F5F5]"
                        }`}
                >
                    <Eye className="size-4" />
                    {template.visible ? "Visible" : "Hidden"}
                </button>

                {/* Edit */}
                <button
                    onClick={() => onEdit(template.id)}
                    className="size-9 rounded-sm border flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    <Pencil className="size-4" />
                </button>

                {/* Delete */}
                <button
                    onClick={() => onDelete(template.id)}
                    className="size-9 rounded-sm border border-red-100 bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors"
                >
                    <Trash2 className="size-4" />
                </button>
            </div>
        </div>
    )
}
