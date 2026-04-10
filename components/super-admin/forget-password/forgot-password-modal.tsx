"use client"

import { useState, useRef, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { EmailStep } from "./email-step"

interface Props {
  open: boolean
  setOpen: (val: boolean) => void
}

type Step = "email" | "otp"

export function ForgotPasswordModal({ open, setOpen }: Props) {
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(60)

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Reset when modal closes
  useEffect(() => {
    if (!open) {
      setStep("email")
      setEmail("")
      setOtp(["", "", "", "", "", ""])
      setTimer(60)
    }
  }, [open])

  // OTP timer
  useEffect(() => {
    if (step === "otp" && timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [step, timer])

  // Email validation
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleContinueEmail = () => {
    if (!isValidEmail) return
    setStep("otp")
    setTimeout(() => inputRefs.current[0]?.focus(), 100)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)

    if (!pasted) return

    const newOtp = pasted.split("").concat(Array(6).fill("")).slice(0, 6)
    setOtp(newOtp)

    const nextIndex = Math.min(pasted.length, 5)
    inputRefs.current[nextIndex]?.focus()
  }

  const handleVerifyOtp = () => {
    const otpValue = otp.join("")
    console.log("OTP:", otpValue)
    setOpen(false)
  }

  const resendCode = () => {
    setTimer(60)
    console.log("Resend OTP")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[480px] p-7 gap-0 bg-white rounded-md shadow-lg">
        
        {/* ✅ Accessible Header */}
        <DialogHeader className="mb-6">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            {step === "email"
              ? "Forgot your password?"
              : "Enter Verification Code"}
          </DialogTitle>

          <p className="text-sm text-gray-500 mt-1">
            {step === "email" ? (
              "Enter your email to receive a verification code."
            ) : (
              <>
                Code sent to{" "}
                <span className="font-medium text-gray-900">
                  {email}
                </span>
              </>
            )}
          </p>
        </DialogHeader>

        {/* ✅ Step Content */}
        {step === "email" ? (
          <EmailStep
            email={email}
            setEmail={setEmail}
            isValidEmail={isValidEmail}
            onContinue={handleContinueEmail}
            onCancel={() => setOpen(false)}
          />
        ) : (
          <div className="space-y-5">
            <div className="flex gap-2">
              {otp.map((digit, i) => (
                <Input
                  key={i}
                  ref={(el) => {
                    inputRefs.current[i] = el
                  }}
                  value={digit}
                  onChange={(e) =>
                    handleOtpChange(i, e.target.value)
                  }
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  maxLength={1}
                  className="h-12 text-center text-lg font-semibold rounded-md border-gray-300 focus:border-[#18349B]"
                />
              ))}
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">
                {timer > 0
                  ? `Resend in ${timer}s`
                  : "Didn't receive code?"}
              </span>

              <button
                disabled={timer > 0}
                onClick={resendCode}
                className={`font-medium ${
                  timer > 0
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-[#18349B] hover:underline"
                }`}
              >
                Resend
              </button>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setStep("email")}
                className="h-10 px-4 rounded-md"
              >
                Back
              </Button>

              <Button
                onClick={handleVerifyOtp}
                disabled={otp.some((d) => !d)}
                className="h-10 px-4 bg-[#18349B] hover:bg-[#122a7a] text-white rounded-md"
              >
                Verify
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}