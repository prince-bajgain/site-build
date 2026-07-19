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
import { useAppSelector } from "@/store/hooks"

interface Props {
    open: boolean
    setOpen: (val: boolean) => void
}

export function ProfileSettingModal({ open, setOpen }: Props) {
    const user = useAppSelector((state) => state.authentication.user);

    const initialData = {
        fullName: user?.full_name || "",
        email: user?.email || "",
        image: "",
    }

    const [form, setForm] = useState(initialData)
    const [originalForm, setOriginalForm] = useState(initialData)
    const [errors, setErrors] = useState<{ email?: string }>({})

    const fileRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (user) {
            const apiData = {
                fullName: user.full_name || "",
                email: user.email || "",
                image: "",
            }

            setForm(apiData)
            setOriginalForm(apiData)
        }
    }, [user])

    const hasChanges =
        form.fullName !== originalForm.fullName ||
        form.email !== originalForm.email ||
        form.image !== originalForm.image

    useEffect(() => {
        const newErrors: { email?: string } = {}

        if (!form.email.includes("@")) {
            newErrors.email = "Invalid email"
        }

        setErrors(newErrors)
    }, [form])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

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
        setOriginalForm(form)
        setOpen(false)
    }

    const getInitials = (name: string) =>
        name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()

    const isValid = Object.keys(errors).length === 0

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-110 p-0 overflow-hidden gap-0 bg-neutral-1 rounded-sm">

                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-[20px] font-semibold text-neutral-11 border-b border-neutral-2 pb-4">
                        Profile Settings
                    </DialogTitle>
                </DialogHeader>

                <div className="px-6 space-y-6 pb-4">

                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                        <Avatar className="size-16">
                            <AvatarImage src={form.image} />
                            <AvatarFallback className="bg-primary-6 text-neutral-1 font-semibold">
                                {getInitials(form.fullName || "U")}
                            </AvatarFallback>
                        </Avatar>

                        <div className="space-y-1.5">
                            <p className="text-[16px] font-medium text-neutral-11">
                                Profile Image
                            </p>
                            <p className="text-[12px] text-neutral-9">
                                Upload new image to change your profile image
                            </p>

                            <Button
                                size="sm"
                                onClick={handleUploadClick}
                                className="h-7 text-xs bg-primary-6 hover:bg-primary-6/90 text-neutral-1 px-5 py-4 rounded-sm mt-1 cursor-pointer"
                            >
                                Upload
                            </Button>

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
                            <label className="text-sm font-medium text-neutral-9">
                                Full Name
                            </label>
                            <Input
                                name="fullName"
                                value={form.fullName}
                                onChange={handleChange}
                                className="mt-1 h-10 border-neutral-5 text-neutral-11 "
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-neutral-9">
                                Email Address
                            </label>
                            <Input
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="mt-1 h-10 border-neutral-5 text-neutral-11 "
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex cursor-pointer justify-end gap-3 px-6 py-4 border-t border-gray-10">
                    <Button
                        variant="outline"
                        onClick={handleDiscard}
                        className="rounded-sm"
                    >
                        Discard Changes
                    </Button>

                    <Button
                        onClick={handleSave}
                        disabled={!hasChanges || !isValid}
                        className="bg-primary-6 cursor-pointer hover:bg-primary-6/90 text-neutral-1 rounded-sm disabled:opacity-50"
                    >
                        Save Changes
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}