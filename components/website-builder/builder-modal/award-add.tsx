"use client"

import { useEffect, useState } from "react"
import {
	AlignCenter,
	AlignJustify,
	AlignLeft,
	AlignRight,
	Bold,
	Italic,
	Link as LinkIcon,
	List,
	ListOrdered,
	Strikethrough,
	Underline,
	X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type AwardFormValues = {
	title: string
	description: string
}

interface AwardAddModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	onAdd?: (values: AwardFormValues) => void
}

export default function AwardAddModal({
	open,
	onOpenChange,
	onAdd,
}: AwardAddModalProps) {
	const [title, setTitle] = useState("")
	const [description, setDescription] = useState("")

	useEffect(() => {
		if (!open) {
			setTitle("")
			setDescription("")
		}
	}, [open])

	const handleSubmit = () => {
		const nextTitle = title.trim()
		const nextDescription = description.trim()

		if (!nextTitle || !nextDescription) {
			return
		}

		onAdd?.({
			title: nextTitle,
			description: nextDescription,
		})
		onOpenChange(false)
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[90vh] overflow-y-auto p-0 gap-0 sm:max-w-4xl [&>button:last-child]:hidden">
				<DialogHeader className="flex flex-row items-center justify-between border-b border-border px-6 py-4">
					<DialogTitle className="text-2xl font-semibold text-foreground">
						Add New Award
					</DialogTitle>
					<button
						type="button"
						onClick={() => onOpenChange(false)}
						className="text-foreground/80 transition-colors hover:text-foreground"
						aria-label="Close modal"
					>
						<X className="h-6 w-6" />
					</button>
				</DialogHeader>

				<div className="space-y-6 px-6 py-5">
					<div>
						<Label htmlFor="award-title" className="mb-2 text-base font-medium text-foreground">
							Title
						</Label>
						<Input
							id="award-title"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="e.g. Best Luxury Hotel"
							className="h-11 text-base"
						/>
					</div>

					<div>
						<Label htmlFor="award-description" className="mb-2 text-base font-medium text-foreground">
							Description
						</Label>

						<div className="mb-2 flex flex-wrap items-center gap-2">
							<div className="flex items-center gap-1 rounded-md border border-border bg-background p-1">
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Bold">
									<Bold className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Italic">
									<Italic className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Underline">
									<Underline className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Strikethrough">
									<Strikethrough className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Link">
									<LinkIcon className="h-4 w-4" />
								</button>
							</div>

							<div className="flex items-center gap-1 rounded-md border border-border bg-background p-1 text-sm">
								{['H1', 'H2', 'H3', 'H4', 'H5', 'H6'].map((size) => (
									<button key={size} type="button" className="rounded px-2 py-1 hover:bg-muted">
										{size}
									</button>
								))}
							</div>

							<div className="flex items-center gap-1 rounded-md border border-border bg-background p-1">
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Align left">
									<AlignLeft className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Align center">
									<AlignCenter className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Align right">
									<AlignRight className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Align justify">
									<AlignJustify className="h-4 w-4" />
								</button>
							</div>

							<div className="flex items-center gap-1 rounded-md border border-border bg-background p-1">
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Bulleted list">
									<List className="h-4 w-4" />
								</button>
								<button type="button" className="rounded p-1.5 hover:bg-muted" aria-label="Numbered list">
									<ListOrdered className="h-4 w-4" />
								</button>
							</div>
						</div>

						<Textarea
							id="award-description"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							placeholder="e.g. Awarded by Travel & Leisure for outstanding luxury accommodations..."
							className="min-h-40 resize-none text-base"
						/>
					</div>
				</div>

				<div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
					<Button
						type="button"
						variant="outline"
						className="h-10 min-w-28 text-base"
						onClick={() => onOpenChange(false)}
					>
						Cancel
					</Button>
					<Button
						type="button"
						className="h-10 min-w-32 bg-primary text-base text-white hover:bg-blue-800"
						onClick={handleSubmit}
						disabled={!title.trim() || !description.trim()}
					>
						Add Award
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	)
}