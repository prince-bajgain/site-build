"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Template } from "@/schema/super-admin/template.schema"
import { showAppToast } from "@/components/common/toaster"

import { TemplateCard } from "@/components/super-admin/templates/template-card"
import { TemplateEditDialog } from "@/components/super-admin/templates/template-edit-dialog"
import { AddTemplateDialog } from "@/components/super-admin/templates/template-add"
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"

import { initialTemplates } from "@/lib/super-admin/template.data"

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>(initialTemplates)

  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [deletingTemplate, setDeletingTemplate] = useState<Template | null>(null)

  const toggleVisible = (id: string) => {
    setTemplates((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const newVisible = !t.visible
          showAppToast({
            title: "Template Visibility Updated",
            subtitle: `Template is now ${newVisible ? "visible" : "hidden"}`,
          })
          return { ...t, visible: newVisible }
        }
        return t
      })
    )
  }

  const handleDelete = (id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id))
    showAppToast({
      title: "Template Deleted",
      subtitle: "Template was deleted successfully",
    })
  }

  const handleEdit = (id: string) => {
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
          className="gap-2 px-5 h-10 rounded-sm"
          onClick={() => setAddDialogOpen(true)}
        >
          <Plus className="size-4" />
          Add New Template
        </Button>
      </div>

      <div className="max-h-[70vh] no-scrollbar overflow-y-auto pr-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onToggleVisible={toggleVisible}
              onEdit={() => handleEdit(template.id)}
              onDelete={() => setDeletingTemplate(template)}
            />
          ))}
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
