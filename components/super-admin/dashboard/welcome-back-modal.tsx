"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface WelcomeBackModalProps {
    open: boolean
    setOpen: (open: boolean) => void
    userName: string
}

export default function WelcomeBackModal({ open, setOpen, userName }: WelcomeBackModalProps) {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-md">
                <div className="flex flex-col items-center justify-center gap-4 py-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>

                    <DialogHeader className="text-center">
                        <DialogTitle className="text-2xl font-bold">
                            Welcome back, {userName}! 👋
                        </DialogTitle>
                        <DialogDescription className="mt-2 text-base">
                            You're logged in as an administrator. Ready to manage your dashboard?
                        </DialogDescription>
                    </DialogHeader>

                    <Button
                        onClick={() => setOpen(false)}
                        className="w-full mt-4 bg-primary-6 hover:bg-primary-7 text-white"
                    >
                        Let's Go
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
