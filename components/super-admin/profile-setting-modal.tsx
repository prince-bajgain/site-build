"use client"

import { useEffect, useRef, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Props {
  open: boolean
  setOpen: (val: boolean) => void
}

const initialData = {
  fullName: "Parvesh Chaudhary",
  email: "parveshchaudhary@gmail.com",
  image: "",
}

export function ProfileSettingModal({ open, setOpen }: Props) {
  const [form, setForm] = useState(initialData)
  const [originalForm, setOriginalForm] = useState(initialData)
  const [errors, setErrors] = useState<{ email?: string }>({})
  const [isValid, setIsValid] = useState(true)

  const fileRef = useRef<HTMLInputElement | null>(null)

  // detect changes
  const hasChanges =
    form.fullName !== originalForm.fullName ||
    form.email !== originalForm.email ||
    form.image !== originalForm.image

  // validation
  useEffect(() => {
    const newErrors: { email?: string } = {}

    if (!form.email.includes("@")) {
      newErrors.email = "Invalid email"
    }

    setErrors(newErrors)
    setIsValid(Object.keys(newErrors).length === 0)
  }, [form])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // 🔥 Upload logic
  const handleUploadClick = () => {
    fileRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const imageUrl = URL.createObjectURL(file)
    setForm({ ...form, image: imageUrl })
  }

  const handleDiscard = () => {
    setForm(originalForm)
    setOpen(false)
  }

  const handleSave = () => {
    console.log("Saved:", form)
    setOriginalForm(form)
    setOpen(false)
  }

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden gap-0 bg-[#F5F5F5] rounded-none">

        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4">
            Profile Settings
          </DialogTitle>
        </DialogHeader>

        <div className="px-6 space-y-6 pb-4">

          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={form.image} />
              <AvatarFallback className="bg-[#18349B] text-white font-semibold">
                {getInitials(form.fullName)}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1.5">
              <p className="text-l font-medium text-[#101828]">
                Profile Image
              </p>
              <p className="text-xs text-gray-500">
                Upload new image to change your profile image
              </p>

              <Button
                size="sm"
                onClick={handleUploadClick}
                className="h-7 text-xs bg-[#18349B] hover:bg-[#122a7a] text-white px-5 rounded-none mt-1 cursor-pointer"
              >
                Upload
              </Button>

              {/* Hidden input */}
              <input
                type="file"
                accept="image/*"
                ref={fileRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#414651]">
                Full Name
              </label>
              <Input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="mt-1 h-10"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#414651]">
                Email Address
              </label>
              <Input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 h-10"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.email}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-10">
          <Button
            variant="outline"
            onClick={handleDiscard}
            className="rounded-none"
          >
            Discard Changes
          </Button>

          <Button
            onClick={handleSave}
            disabled={!hasChanges || !isValid}
            className="bg-[#18349B] hover:bg-[#122a7a] text-white rounded-none disabled:opacity-50"
          >
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}