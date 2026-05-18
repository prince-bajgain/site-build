"use client"

import { ChangeEvent, useEffect, useRef, useState } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type LeadershipFormValues = {
	Name: string
	position: string
	Photo?: File | string
}

type ModalMode = "add" | "view" | "edit"

interface LeadershipAddModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	mode?: ModalMode
	leadership?: LeadershipFormValues & { id: string }
	onAdd?: (values: LeadershipFormValues) => void | Promise<void>
	onUpdate?: (id: string, values: LeadershipFormValues) => void | Promise<void>
	isSaving?: boolean
}

export default function LeadershipAddModal({
	open,
	onOpenChange,
	mode = "add",
	leadership,
	onAdd,
	onUpdate,
	isSaving = false,
}: LeadershipAddModalProps) {
	const [Name, setName] = useState("")
	const [position, setPosition] = useState("")
	const [Photo, setPhoto] = useState<string | undefined>(undefined)
	const fileInputRef = useRef<HTMLInputElement>(null)
	const [photoFile, setPhotoFile] = useState<File | undefined>(undefined)

	useEffect(() => {
		if (!open) {
			setName("")
			setPosition("")
			setPhoto(undefined)
						setPhotoFile(undefined)
			return
		}

		if (mode === "view" || mode === "edit") {
			setName(leadership?.Name || "")
			setPosition(leadership?.position || "")
			setPhoto(typeof leadership?.Photo === "string" ? leadership.Photo : undefined)
					setPhotoFile(undefined)
		}
	}, [open, mode, leadership])

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		const reader = new FileReader()
		reader.onload = (event) => {
			const result = event.target?.result
			if (typeof result === "string") {
				setPhoto(result)
			}
		}
		reader.readAsDataURL(file)
		setPhotoFile(file)

		if (fileInputRef.current) {
			fileInputRef.current.value = ""
		}
	}

	const handleSubmit = async () => {
		const nextName = Name.trim()
		const nextPosition = position.trim()
		const hasPhoto = Boolean(photoFile || Photo)

		if (mode === "add" && (!nextName || !nextPosition || !hasPhoto)) {
			return
		}

		if (mode === "edit" && (!nextName || !nextPosition)) {
			return
		}

		const values: LeadershipFormValues = {
			Name: nextName,
			position: nextPosition,
			Photo: photoFile ?? Photo,
		}

		if (mode === "add") {
			await onAdd?.(values)
		} else if (mode === "edit" && leadership?.id) {
			await onUpdate?.(leadership.id, values)
		}

		onOpenChange(false)
	}

	const isReadOnly = mode === "view"
	const modalTitle =
		mode === "add"
			? "Add New Member"
			: mode === "edit"
				? "Edit Member Details"
				: "View Member Details"

	const cancelLabel = mode === "edit" ? "Discard Changes" : "Cancel"
	const submitLabel = mode === "add" ? "Add Member" : "Save Changes"
	const isSubmitDisabled =
		isSaving ||
		(mode === "add" && (!Name.trim() || !position.trim() || !photoFile))

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[85vh] overflow-y-auto gap-0 p-0 sm:max-w-4xl [&>button:last-child]:hidden">
				<DialogHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4">
					<DialogTitle className="text-2xl font-semibold text-foreground">
						{modalTitle}
					</DialogTitle>
					<DialogDescription className="hidden" />
					<button
						type="button"
						onClick={() => onOpenChange(false)}
						className="text-foreground/80 transition-colors hover:text-foreground"
						aria-label="Close modal"
					>
						<X className="h-6 w-6" />
					</button>
				</DialogHeader>

				<div className="space-y-5 px-6 py-5">
					<div>
						<Label htmlFor="name" className="mb-2 block text-base font-medium text-foreground">
							Name
						</Label>
						<Input
							id="name"
							value={Name}
							onChange={(e) => !isReadOnly && setName(e.target.value)}
							placeholder="e.g. James Thornton"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
					</div>

					<div>
						<Label htmlFor="position" className="mb-2 block text-base font-medium text-foreground">
							Position
						</Label>
						<Input
							id="position"
							value={position}
							onChange={(e) => !isReadOnly && setPosition(e.target.value)}
							placeholder="e.g. Chief Executive Officer"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
					</div>

					<div>
						<Label className="mb-2 block text-base font-medium text-foreground">
							Photo
						</Label>

						<input
							ref={fileInputRef}
							type="file"
							accept="image/png,image/jpeg,image/jpg"
							className="hidden"
							onChange={handleFileChange}
							disabled={isReadOnly}
						/>

						{Photo ? (
							<div className="relative overflow-hidden rounded-md border border-border">
								<img
									src={Photo}
									alt="Photo"
									className="h-32 w-full object-cover"
								/>
								{!isReadOnly && (
									<button
										type="button"
										onClick={() => {
											setPhoto(undefined)
											setPhotoFile(undefined)
										}}
										className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
										aria-label="Remove photo"
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</div>
						) : (
							<button
								type="button"
								onClick={() => fileInputRef.current?.click()}
								disabled={isReadOnly}
								className="flex h-24 w-full flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/20 px-4 text-center transition-colors hover:bg-muted/30 disabled:cursor-not-allowed disabled:opacity-70"
							>
								<Upload className="mb-2 h-6 w-6 text-muted-foreground" />
								<span className="text-sm text-foreground">Click or drag and drop to upload a file</span>
								<span className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</span>
							</button>
						)}
					</div>
				</div>

				<div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
					<Button
						type="button"
						variant="outline"
						className="h-10 min-w-32 text-base"
						onClick={() => onOpenChange(false)}
					>
						{isReadOnly ? "Close" : cancelLabel}
					</Button>

					{!isReadOnly && (
						<Button
							type="button"
							className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5"
							onClick={handleSubmit}
							disabled={isSubmitDisabled}
						>
							{isSaving ? "Saving..." : submitLabel}
						</Button>
					)}
				</div>
			</DialogContent>
		</Dialog>
	)
}
