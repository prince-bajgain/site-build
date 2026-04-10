"use client"

import { useState, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { pageSEOSchema } from "@/schema/super-admin/seo.schema"
import { SearchEnginePreview } from "./SearchEnginePreview"
import { Upload } from "lucide-react"

const pages = [
  { value: "home", label: "Home" },
  { value: "about", label: "About Us" },
  { value: "contact", label: "Contact" },
  { value: "services", label: "Services" },
  { value: "blog", label: "Blog" },
]

export function SEOForm() {
  const [selectedPage, setSelectedPage] = useState("home")

  const [form, setForm] = useState({
    metaHeading: "Everest Hotel | Best Hotel in Pokhara",
    metaDescription: "Experience luxury stay in pokhara",
    focusedKeyword: "Hotel in pokhara",
    urlSlug: "/About-us",
  })

  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({})
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (file: File) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleImageUpload(file)
  }

  return (
    <div className="bg-white p-4 rounded-md  border-gray-200">

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">

        {/* LEFT SIDE */}
        <div className=" mt-2 space-y-5 pr-4  border-gray-200">

          {/* Select Page */}
          <div>
            <Label className="text-sm text-gray-600">Select Page</Label>
            <Select value={selectedPage} onValueChange={setSelectedPage}>
              <SelectTrigger className="h-10 border border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pages.map((page) => (
                  <SelectItem key={page.value} value={page.value}>
                    {page.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Meta Heading */}
          <div>
            <Label className="text-sm text-gray-600">Meta Heading</Label>
            <Input
              className="h-10 border border-gray-300"
              value={form.metaHeading}
              onChange={(e) =>
                setForm({ ...form, metaHeading: e.target.value })
              }
            />
          </div>

          {/* Meta Description */}
          <div>
            <Label className="text-sm text-gray-600">Meta Description</Label>
            <Textarea
              className="border border-gray-300"
              value={form.metaDescription}
              onChange={(e) =>
                setForm({ ...form, metaDescription: e.target.value })
              }
            />
          </div>

          {/* Focused Keyword */}
          <div>
            <Label className="text-sm text-gray-600">Focused Keyword</Label>
            <Input
              className="h-10 border border-gray-300"
              value={form.focusedKeyword}
              onChange={(e) =>
                setForm({ ...form, focusedKeyword: e.target.value })
              }
            />
          </div>

          {/* URL Slug */}
          <div>
            <Label className="text-sm text-gray-600">URL Slug</Label>
            <Input
              className="h-10 border border-gray-300"
              value={form.urlSlug}
              onChange={(e) =>
                setForm({ ...form, urlSlug: e.target.value })
              }
            />
          </div>

          {/* Image Upload */}
          <div>
            <Label className="text-sm text-gray-600">
              Social Sharing Image
            </Label>

            <div
              className="border-2 border-dashed border-gray-300 rounded-md p-6 cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  className="max-h-32 object-contain mx-auto"
                />
              ) : (
                <div className="text-center text-gray-500">
                  <Upload className="mx-auto mb-2" />
                  Click or drag image
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* RIGHT SIDE - PREVIEW */}
        <div className="sticky top-4 self-start pl-4">
          <SearchEnginePreview
            heading={form.metaHeading}
            description={form.metaDescription}
            slug={form.urlSlug}
            image={imagePreview}
          />
        </div>

      </div>
    </div>
  )
}