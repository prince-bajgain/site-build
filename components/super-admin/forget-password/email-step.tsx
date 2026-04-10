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
          className="h-11 rounded-md border-gray-300 focus:border-[#18349B] focus:ring-0"
        />

        {!isValidEmail && email && (
          <p className="text-xs text-red-500">Enter a valid email</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onCancel}
          className="h-10 px-4 rounded-md"
        >
          Cancel
        </Button>

        <Button
          onClick={onContinue}
          disabled={!isValidEmail}
          className="h-10 px-4 bg-[#18349B] hover:bg-[#122a7a] text-white rounded-md"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}