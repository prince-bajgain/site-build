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

type StaffFormValues = {
	Name: string
	role: string
	email: string
	Photo?: string
}

type ModalMode = "add" | "view" | "edit"

interface StaffAddModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	mode?: ModalMode
	staff?: StaffFormValues & { id: string }
	onAdd?: (values: StaffFormValues) => void
	onUpdate?: (id: string, values: StaffFormValues) => void
}

export default function StaffAddModal({
	open,
	onOpenChange,
	mode = "add",
	staff,
	onAdd,
	onUpdate,
}: StaffAddModalProps) {
	const [Name, setName] = useState("")
	const [role, setRole] = useState("")
	const [email, setEmail] = useState("")
	const fileInputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		if (!open) {
			setName("")
			setRole("")
			setEmail("")
			return
		}

		if (mode === "view" || mode === "edit") {
			setName(staff?.Name || "")
			setRole(staff?.role || "")
			setEmail(staff?.email || "")
		}
	}, [open, mode, staff])


	const handleSubmit = () => {
		const nextName = Name.trim()
		const nextRole = role.trim()
		const nextEmail = email.trim()

		if (!nextName || !nextRole || !nextEmail) {
			return
		}

		const values: StaffFormValues = {
			Name: nextName,
			role: nextRole,
			email: nextEmail,
		}

		if (mode === "add") {
			onAdd?.(values)
		} else if (mode === "edit" && staff?.id) {
			onUpdate?.(staff.id, values)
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
							value={role}
							onChange={(e) => !isReadOnly && setRole(e.target.value)}
							placeholder="e.g. Chief Executive Officer"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
					</div>

					<div>
						<Label htmlFor="email" className="mb-2 block text-base font-medium text-foreground">
							Email
						</Label>
						<Input
							id="email"
							value={email}
							onChange={(e) => !isReadOnly && setEmail(e.target.value)}
							placeholder="e.g. john.doe@example.com"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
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
							disabled={!Name.trim() || !role.trim() || !email.trim()}
						>
							{submitLabel}
						</Button>
					)}
				</div>
			</DialogContent>
		</Dialog>
	)
}
