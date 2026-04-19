"use client"

import { useState } from "react"
import { Database, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Template } from "@/schema/super-admin/template.schema"
import { showAppToast } from "@/components/common/toaster"

import { TemplateCard } from "@/components/super-admin/templates/template-card"
import { TemplateEditDialog } from "@/components/super-admin/templates/template-edit-dialog"
import { AddTemplateDialog } from "@/components/super-admin/templates/template-add"
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"
import { useGetTemplates } from "@/hooks/super-admin/template"
import { useEffect } from "react"

export default function TemplatesPage() {
  const { data, isLoading } = useGetTemplates()
  const [templates, setTemplates] = useState<Template[]>([])

  useEffect(() => {
    if (data) {
      setTemplates(data)
    }
  }, [data])

  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [deletingTemplate, setDeletingTemplate] = useState<Template | null>(null)

  const toggleVisible = (id: number) => {
    setTemplates((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const newActive = !t.is_active
          showAppToast({
            title: "Template Visibility Updated",
            subtitle: `Template is now ${newActive ? "visible" : "hidden"}`,
          })
          return { ...t, is_active: newActive }
        }
        return t
      })
    )
  }

  const handleDelete = (id: number) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id))
    showAppToast({
      title: "Template Deleted",
      subtitle: "Template was deleted successfully",
    })
  }

  const handleEdit = (id: number) => {
    const template = templates.find((t) => t.id === id)
    if (template) {
      setEditingTemplate(template)
      setIsEditDialogOpen(true)
    }
  }

  const handleSaveEdit = (updatedTemplate: Template) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === updatedTemplate.id ? updatedTemplate : t))
    )
    showAppToast({
      title: "Template Updated",
      subtitle: "Template was updated successfully",
    })
  }

  const handleAddTemplate = (newTemplate: Template) => {
    setTemplates((prev) => [newTemplate, ...prev])
    showAppToast({
      title: "Template Added",
      subtitle: "Template was added successfully",
    })
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center px-1.5">
        <h1 className="text-xl font-bold text-gray-900">Templates</h1>

        {/*  OPEN DIALOG */}
        <Button
          className="gap-2 px-5 h-10 bg-primary-6 text-white hover:bg-primary-7 cursor-pointer  rounded-sm"
          onClick={() => setAddDialogOpen(true)}
        >
          <Plus className="size-4" />
          Add New Template
        </Button>
      </div>

      <div className="max-h-[70vh] no-scrollbar overflow-y-auto pr-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-24 border border-dashed border-gray-200 rounded-md bg-white">

              {/* Icon */}
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-4">
                <Database className="w-6 h-6 text-gray-400" />
              </div>

              {/* Text */}
              <h3 className="text-sm font-semibold text-gray-900">
                No Templates Available
              </h3>

            </div>
          ) : (
            templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onToggleVisible={toggleVisible}
                onEdit={() => handleEdit(template.id)}
                onDelete={() => setDeletingTemplate(template)}
              />
            ))
          )}
        </div>
      </div>

      {/* Edit Dialog */}
      <TemplateEditDialog
        template={editingTemplate}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveEdit}
      />

      {/*  Add Dialog */}
      <AddTemplateDialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        onAdd={handleAddTemplate}
      />

      {/* Delete Dialog */}
      <ConfirmDeleteDialog
        open={!!deletingTemplate}
        itemName={deletingTemplate?.name || "this template"}
        onClose={() => setDeletingTemplate(null)}
        onConfirm={() => {
          if (deletingTemplate) {
            handleDelete(deletingTemplate.id)
            setDeletingTemplate(null)
          }
        }}
      />
    </div>
  )
}
