"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface Props {
  open: boolean
  setOpen: (val: boolean) => void
}

export function ForgotPasswordModal({ open, setOpen }: Props) {
  const [email, setEmail] = useState("")

  const handleContinue = () => {
    // mock send link
    console.log("Send code to", email)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[440px] p-6 sm:p-8 gap-0 bg-[#F5F5F5] shadow-l rounded-none">
        <DialogHeader className="mb-6 space-y-2 text-left">
          <DialogTitle className="text-[22px] font-bold text-gray-900 leading-tight">
            Forgot your password?
          </DialogTitle>
          <p className="text-gray-500 text-[12px]">
            No worries. Enter your email and we'll send a one-time code to get you back in.
          </p>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 border border-gray-200 text-sm 
             focus-visible:ring-0 focus-visible:outline-none 
             focus:border-gray-300"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="h-11 w-[100px]  font-medium border border-gray-200 text-gray-700 rounded-none"
            >
              Back
            </Button>

            <Button
              onClick={handleContinue}
              disabled={!email}
              className="h-11 w-[100px]  bg-[#18349B] hover:bg-[#122a7a] text-white font-medium rounded-none disabled:opacity-50"
            >
              Continue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
