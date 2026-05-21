"use client"

import { useEffect, useState } from "react"
import { Database, Plus } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

import { Template } from "@/schema/super-admin/template.schema"

import { TemplateCard } from "@/components/super-admin/templates/template-card"
import { TemplateEditDialog } from "@/components/super-admin/templates/template-edit-dialog"
import { AddTemplateDialog } from "@/components/super-admin/templates/template-add"
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete"

import Pagination from "@/components/common/pagination"

import {
  useDeleteTemplate,
  useGetTemplates,
} from "@/hooks/super-admin/template"

export default function TemplatesPage() {
  const [page, setPage] = useState(1)

  const {
    data: templatesData,
    refetch,
    isLoading,
  } = useGetTemplates(page)

  const deleteTemplateMutation = useDeleteTemplate()

  const [templates, setTemplates] = useState<Template[]>([])

  const [editingTemplate, setEditingTemplate] =
    useState<Template | null>(null)

  const [isEditDialogOpen, setIsEditDialogOpen] =
    useState(false)

  const [addDialogOpen, setAddDialogOpen] =
    useState(false)

  const [deletingTemplate, setDeletingTemplate] =
    useState<Template | null>(null)

  useEffect(() => {
    if (templatesData?.results) {
      setTemplates(templatesData.results)
    }
  }, [templatesData])

  const toggleVisible = (id: number) => {
    setTemplates((prev) =>
      prev.map((template) => {
        if (template.id === id) {
          return {
            ...template,
            is_active: !template.is_active,
          }
        }

        return template
      })
    )
  }

  //Delete Template
  const handleDelete = async (slug: string) => {
    try {
      await deleteTemplateMutation.mutateAsync(slug)

      setTemplates((prev) =>
        prev.filter((template) => template.slug !== slug)
      )

      toast.success("Template deleted successfully")

      setDeletingTemplate(null)

      await refetch()
    } catch (error) {
      console.error("Delete error:", error)

      toast.error("Failed to delete template")
    }
  }

  //Edit Template
  const handleEdit = (id: number) => {
    const template = templates.find(
      (template) => template.id === id
    )

    if (template) {
      setEditingTemplate(template)

      setIsEditDialogOpen(true)
    }
  }

  //save edit
  const handleSaveEdit = (
    updatedTemplate: Template
  ) => {
    setTemplates((prev) =>
      prev.map((template) =>
        template.id === updatedTemplate.id
          ? updatedTemplate
          : template
      )
    )
  }

  //Add Template
  const handleAddTemplate = async () => {
    setAddDialogOpen(false)

    await refetch()
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center px-1.5">
        <h1 className="text-xl font-bold text-gray-900">
          Templates
        </h1>

        <Button
          className="gap-2 px-5 h-10 bg-primary-6 text-white hover:bg-primary-7 cursor-pointer rounded-sm"
          onClick={() => setAddDialogOpen(true)}
        >
          <Plus className="size-4" />
          Add New Template
        </Button>
      </div>

      {/* Templates Grid */}
      <div className="max-h-screen no-scrollbar pr-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {!isLoading && templates.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-24 border border-dashed border-gray-200 rounded-md bg-white">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 mb-4">
                <Database className="w-6 h-6 text-gray-400" />
              </div>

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
                onDelete={() =>
                  setDeletingTemplate(template)
                }
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination */}
      {templatesData && (
        <Pagination
          currentPage={page}
          totalPages={Math.ceil(
            templatesData.count / 10
          )}
          onPageChange={handlePageChange}
        />
      )}

      {/* Edit Dialog */}
      <TemplateEditDialog
        template={editingTemplate}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveEdit}
      />

      {/* Add Dialog */}
      <AddTemplateDialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        onAdd={handleAddTemplate}
      />

      {/* Delete Dialog */}
      <ConfirmDeleteDialog
        open={!!deletingTemplate}
        itemName={
          deletingTemplate?.name || "this template"
        }
        onClose={() => setDeletingTemplate(null)}
        onConfirm={() => {
          if (deletingTemplate?.slug) {
            handleDelete(deletingTemplate.slug)
          }
        }}
      />
    </div>
  )
}