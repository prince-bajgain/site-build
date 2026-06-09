"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { CreateStaffPayload, ApiStaff } from "@/types/client/staff/staff.types"

type ModalMode = "add" | "view" | "edit"

interface StaffAddModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	mode?: ModalMode
	staff?: ApiStaff
	onAdd?: (values: CreateStaffPayload) => void
	onUpdate?: (id: number, values: CreateStaffPayload) => void
}

export default function StaffAddModal({
	open,
	onOpenChange,
	mode = "add",
	staff,
	onAdd,
	onUpdate,
}: StaffAddModalProps) {
	const [fullName, setFullName] = useState("")
	const [role, setRole] = useState("")
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")

	useEffect(() => {
		if (!open) {
			setFullName("")
			setRole("")
			setEmail("")
			setPassword("")
			return
		}

		if (mode === "view" || mode === "edit") {
			setFullName(staff?.user.full_name || "")
			setRole(staff?.role || "")
			setEmail(staff?.user.email || "")
			setPassword("")
		}
	}, [open, mode, staff])


	const handleSubmit = () => {
		const nextName = fullName.trim()
		const nextRole = role.trim()
		const nextEmail = email.trim()

		if (!nextName || !nextRole || !nextEmail || (mode === "add" && !password)) {
			return
		}

		const values: CreateStaffPayload = {
			full_name: nextName,
			role: nextRole,
			email: nextEmail,
			...(password && { password }),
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
							value={fullName}
							onChange={(e) => !isReadOnly && setFullName(e.target.value)}
							placeholder="e.g. James Thornton"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
					</div>

					<div>
						<Label htmlFor="position" className="mb-2 block text-base font-medium text-foreground">
							Role
						</Label>
						<Select
							value={role}
							onValueChange={(value) => !isReadOnly && setRole(value)}
							disabled={isReadOnly}
						>
							<SelectTrigger id="position" className="h-11 text-base">
								<SelectValue placeholder="Select a role" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="owner">Owner</SelectItem>
								<SelectItem value="receptionist">Receptionist</SelectItem>
								<SelectItem value="manager">Manager</SelectItem>
								<SelectItem value="accountant">Accountant</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div>
						<Label htmlFor="email" className="mb-2 block text-base font-medium text-foreground">
							Email
						</Label>
						<Input
							id="email"
							type="email"
							value={email}
							onChange={(e) => !isReadOnly && setEmail(e.target.value)}
							placeholder="e.g. john.doe@example.com"
							disabled={isReadOnly}
							className="h-11 text-base"
						/>
					</div>
					
					{mode === "add" && (
						<div>
							<Label htmlFor="password" className="mb-2 block text-base font-medium text-foreground">
								Password
							</Label>
							<Input
								id="password"
								type="password"
								value={password}
								onChange={(e) => !isReadOnly && setPassword(e.target.value)}
								placeholder="Enter password"
								disabled={isReadOnly}
								className="h-11 text-base"
							/>
						</div>
					)}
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
							disabled={!fullName.trim() || !role.trim() || !email.trim() || (mode === "add" && !password)}
						>
							{submitLabel}
						</Button>
					)}
				</div>
			</DialogContent>
		</Dialog>
	)
}
