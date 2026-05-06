"use client"

import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ImageIcon, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import {
  AssignDomainFormSchema,
  type AssignDomainForm,
  type Domain,
} from "@/schema/super-admin/domain.schema"

interface AssignDomainDialogProps {
  open: boolean
  onClose: () => void
  onAdd: (domain: Domain) => void
}

export function AssignDomainDialog({
  open,
  onClose,
  onAdd,
}: AssignDomainDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<AssignDomainForm>({
    resolver: zodResolver(AssignDomainFormSchema),
    defaultValues: {
      client: "",
      subdomain: "",
      customDomain: "",
      dnsStatus: "Active",
      sslStatus: "Pending",
    },
    mode: "onChange",
  })
  const [subdomain, setSubdomain] = useState("")

  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) setFile(selected)
  }

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files?.[0]
    if (dropped && (dropped.type === "image/png" || dropped.type === "image/jpeg")) {
      setFile(dropped)
    }
  }

  const dnsHost = subdomain
    ? `@${subdomain.replace(/\./g, "").slice(0, 14)}`
    : "@yourhosttoken"

  const handleClose = () => {
    reset()
    setFile(null)
    setDragOver(false)
    onClose()
  }

  const onSubmit = (data: AssignDomainForm) => {
    onAdd({
      id: Date.now().toString(),
      ...data,
      lastUpdated: new Date().toISOString().split("T")[0],
    })
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-115 max-h-[80vh] overflow-y-auto p-0 gap-0 rounded-sm [&>button:last-child]:hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {/* Sticky Header */}
        <DialogHeader className="sticky top-0 z-10 flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 bg-white">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Assign New Domain
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-gray-400 hover:text-gray-700 -mr-1"
            onClick={handleClose}
          >
            <X className="size-4" />
          </Button>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 space-y-4">

            {/* Client */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Client</Label>
              <Input
                placeholder="Enter client name"
                {...register("client")}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
              {errors.client && (
                <p className="text-xs text-red-500">{errors.client.message}</p>
              )}
            </div>

            {/* Subdomain */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Subdomain</Label>
              <Input
                placeholder="e.g. client.yourdomain.com"
                {...register("subdomain", { onChange: (e) => setSubdomain(e.target.value) })}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
              {errors.subdomain && (
                <p className="text-xs text-red-500">{errors.subdomain.message}</p>
              )}
            </div>

            {/* Custom Domain */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-gray-700">Custom Domain</Label>
              <Input
                placeholder="e.g. www.clientsite.com"
                {...register("customDomain")}
                className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>

            {/* DNS Instructions */}
            <div className="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/60">
              <div>
                <p className="text-sm font-semibold text-gray-800">DNS Instructions</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Please configure this DNS record at your domain host to point it to our IP.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-gray-400 w-10 shrink-0">Type :</span>
                  <span className="font-medium text-gray-800">Text Record</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-gray-400 w-10 shrink-0">Host :</span>
                  <span className="font-mono font-medium text-gray-800">{dnsHost}</span>
                </div>
              </div>
            </div>

            {/* File Upload */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={[
                "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed",
                "py-8 cursor-pointer transition-colors",
                dragOver
                  ? "border-orange-400 bg-orange-50"
                  : "border-gray-200 bg-gray-50/50 hover:border-gray-300 hover:bg-gray-50",
              ].join(" ")}
            >
              <ImageIcon className="size-8 text-gray-300" />
              {file ? (
                <p className="text-sm font-medium text-gray-700">{file.name}</p>
              ) : (
                <>
                  <p className="text-sm text-gray-500">Click or drag and drop to upload a file</p>
                  <p className="text-xs text-gray-400">PNG, JPEG (Max 5 MB)</p>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="sticky bottom-0 z-10 flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-white">
            <Button
              type="button"
              variant="outline"
              className="h-10 px-6 text-sm font-medium border-gray-200 text-gray-700 hover:bg-gray-50"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-10 px-6 text-sm font-semibold bg-secondary-4 hover:bg-secondary-5"
              disabled={!isValid}
            >
              Assign Domain
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}