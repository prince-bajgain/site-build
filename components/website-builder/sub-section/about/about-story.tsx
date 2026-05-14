"use client"

import { ChangeEvent, useEffect, useState } from "react"
import { Loader2, Upload } from "lucide-react"
import { toast } from "sonner"

import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"
import { Button } from "@/components/ui/button"
import { getAboutUs, updateAboutUs } from "@/services/client/website-builder/about-us.api"
import { IMAGE_BASE_URL } from "@/services/api.endpoint"
import { getBackendDomain } from "@/services/token-storage"

const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "")

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue
  }

  return `https://${cleanedValue}`
}

const resolveImageUrl = (value: string | null) => {
  if (!value) return null

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value
  }

  const imageBaseUrl = IMAGE_BASE_URL || getBackendDomain()
  if (!imageBaseUrl) return value

  const origin = normalizeOrigin(imageBaseUrl)
  const path = value.startsWith("/") ? value : `/${value}`
  return new URL(path, `${origin}/`).toString()
}

export default function AboutStorySection(){
    const [story, setStory] = useState("")
    const [sectionImageUrl, setSectionImageUrl] = useState<string | null>(null)
    const [sectionImageFile, setSectionImageFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
      let mounted = true

      const loadData = async () => {
        setIsLoading(true)
        try {
          const aboutUs = await getAboutUs()
          if (!mounted) return

          setStory(aboutUs.title1 ?? "")
          setSectionImageUrl(resolveImageUrl(aboutUs.section_img ?? null))
          setSectionImageFile(null)
          setPreviewUrl(resolveImageUrl(aboutUs.section_img ?? null))
        } catch (error) {
          toast.error("Failed to load story section")
        } finally {
          if (mounted) {
            setIsLoading(false)
          }
        }
      }

      void loadData()

      return () => {
        mounted = false
      }
    }, [])

    useEffect(() => {
      if (!sectionImageFile) {
        setPreviewUrl(sectionImageUrl)
        return
      }

      const objectUrl = URL.createObjectURL(sectionImageFile)
      setPreviewUrl(objectUrl)

      return () => {
        URL.revokeObjectURL(objectUrl)
      }
    }, [sectionImageFile, sectionImageUrl])

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null
      setSectionImageFile(file)
    }

    const handleSave = async () => {
      setIsSaving(true)
      try {
        const updated = await updateAboutUs({
          title1: story,
          section_img: sectionImageFile,
        })
        setStory(updated.title1 ?? "")
        setSectionImageUrl(resolveImageUrl(updated.section_img ?? null))
        setSectionImageFile(null)
        toast.success("Story section updated successfully")
      } catch (error) {
        toast.error("Failed to update story section")
      } finally {
        setIsSaving(false)
      }
    }

    if (isLoading) {
      return (
        <div className="p-5 text-sm text-muted-foreground">Loading story section...</div>
      )
    }

    return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Tell Story of Your Hotel
            </label>
            <SunEditorRichTextEditor
              value={story}
              onChange={setStory}
                placeholder="Enter the story of your hotel, its history, values, and what makes it unique."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Image
            </label>
            <label className="border border-dashed border-border min-h-44 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-foreground/50 transition-colors">
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleImageChange}
              />

              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="About story"
                  className="h-52 w-full rounded object-cover"
                />
              ) : (
                <>
                  <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                  <p className="text-base text-foreground text-center">
                    Click or drag and drop to upload a file
                  </p>
                  <p className="text-xs text-muted-foreground text-center mt-1">
                    PNG, JPEG (Max 5 MB)
                  </p>
                </>
              )}
            </label>
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              className="bg-secondary-4 text-white hover:bg-secondary-5"
              onClick={() => {
                void handleSave()
              }}
              disabled={isSaving}
            >
              {isSaving ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
    )        
}