import { Eye, Pencil, Trash2, Users } from "lucide-react"
import { Template } from "@/schema/super-admin/template.schema"
import { TemplateThumbnail } from "./template-tumbnail"
import { useDeleteTemplate } from "@/hooks/super-admin/template"
import { toast } from "sonner"

export function TemplateCard({
    template,
    onToggleVisible,
    onEdit,
    onDelete,
}: {
    template: Template
    onToggleVisible: (id: number) => void
    onEdit: (id: number) => void
    onDelete: (template: Template) => void
}) {
    const { mutateAsync: deleteTemplate, isPending } = useDeleteTemplate()

    // const handleDelete = async () => {
    //     try {
    //         await deleteTemplate(template.slug)
    //         onDelete(template.slug)
    //         toast.success("Template deleted successfully")
    //     } catch (error) {
    //         console.error("Failed to delete template:", error)
    //     }
    // }

    return (
        <div className="rounded-tl border bg-white overflow-hidden flex flex-col">

            <TemplateThumbnail src={template.image || ""} name={template.name} />

            <div className="p-4">
                {/* Top Section */}
                <div className="flex items-start justify-between">
                    <h3 className="text-base font-semibold text-[#101828]">
                        {template.name}
                    </h3>

                    <span className="flex items-center border border-gray-200 rounded-sm px-2 py-1 gap-1 text-xs text-[#101828]">
                        <Users className="size-3.5" />
                        {(Number(template.used_by || 0) / 1000).toFixed(1)}k
                    </span>
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span className="whitespace-nowrap">
                        Version: {template.version}
                    </span>

                    <span className="text-gray-500">•</span>

                    <span className="whitespace-nowrap">
                        Last Updated:{" "}
                        {new Date(template.created_at).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                    </span>
                </div>
            </div>

            {/* Button Section */}
            <div className="flex gap-2 px-4 pb-4">

                {/* Toggle Visibility */}
                <button
                    onClick={() => onToggleVisible(template.id)}
                    className="flex-1 h-9 rounded-sm border text-sm flex items-center justify-center gap-1.5 bg-[#F5F5F5] text-[#101828] border-[#F5F5F5] hover:bg-[#EDEDED] transition-colors"
                >
                    <Eye className="size-4" />
                    {template.is_active ? "Visible" : "Hidden"}
                </button>

                {/* Edit */}
                <button
                    onClick={() => onEdit(template.id)}
                    className="size-9 cursor-pointer rounded-sm border flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    <Pencil className="size-4" />
                </button>

                {/* Delete */}
                <button
                    onClick={() => onDelete(template)}
                    className="size-9 cursor-pointer rounded-sm border border-red-100 bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                    <Trash2 className="size-4" />
                </button>

            </div>
        </div>
    )
}