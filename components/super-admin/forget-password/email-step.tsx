"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface EmailStepProps {
  email: string
  setEmail: (val: string) => void
  isValidEmail: boolean
  onContinue: () => void
  onCancel: () => void
}

export function EmailStep({
  email,
  setEmail,
  isValidEmail,
  onContinue,
  onCancel,
}: EmailStepProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-gray-700">
          Email Address
        </label>

        <Input
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 rounded-md border-gray-300 focus:border-primary-6 focus:ring-0"
        />

        {!isValidEmail && email && (
          <p className="text-xs text-red-500">Enter a valid email</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onCancel}
          className="h-10 px-4 rounded-md cursor-pointer"
        >
          Cancel
        </Button>

        <Button
          onClick={onContinue}
          disabled={!isValidEmail}
          className="h-10 px-4 curor-pointer bg-primary-6 hover:bg-primary-6/90 text-neutral-1 rounded-md"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}