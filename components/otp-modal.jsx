"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Smartphone, X, AlertCircle } from "lucide-react"
import { authAPI, generateBrowserFingerprint } from "@/utils/api"

const trackAuthEvent = (type, email, riskScore = 0, success = true) => {
  const events = JSON.parse(localStorage.getItem("authEvents") || "[]")
  const newEvent = {
    type,
    email,
    riskScore,
    success,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    location: "Lagos, Nigeria",
  }

  events.push(newEvent)
  if (events.length > 50) {
    events.splice(0, events.length - 50)
  }

  localStorage.setItem("authEvents", JSON.stringify(events))
  console.log("[v0] Tracked auth event:", newEvent)
}

export function OTPModal({ onSuccess, onCancel, riskScore, email, correlationId, isSignup = false }) {
  const [otp, setOtp] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300)
  const [error, setError] = useState("")

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          onCancel()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [onCancel])

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) return

    setIsVerifying(true)
    setError("")

    try {
      const response = await authAPI.verifyEmail(email, otp)

      if (response.data.success) {
        if (isSignup) {
          trackAuthEvent("signup", email, 15, true)
          await handleDeviceRegistration()
        } else {
          trackAuthEvent("login", email, riskScore, true)
          onSuccess()
        }
      }
    } catch (error) {
      console.error("OTP verification error:", error)

      trackAuthEvent(isSignup ? "signup" : "login", email, riskScore, false)

      setError(error.response?.data?.detail?.message || "Invalid OTP. Please try again.")
    } finally {
      setIsVerifying(false)
    }
  }

  const handleDeviceRegistration = async () => {
    try {
      const publicKeyPem = localStorage.getItem(`publicKey_${email}`)
      const browserFpHash = generateBrowserFingerprint()

      const firstSeenIp = "192.168.1.1"

      const response = await authAPI.registerDevice(email, publicKeyPem, browserFpHash, firstSeenIp)

      if (response.data.success) {
        localStorage.setItem(`device_${email}`, response.data.device_id)
        onSuccess("signup_complete")
      }
    } catch (error) {
      console.error("Device registration error:", error)

      trackAuthEvent("signup", email, riskScore, false)

      setError("Failed to register device. Please try again.")
    }
  }

  const handleResendOTP = async () => {
    try {
      if (isSignup) {
        const password = localStorage.getItem(`temp_password_${email}`) || "defaultPassword"
        await authAPI.signup(email, password)
      }
      setTimeLeft(300)
      setError("")
    } catch (error) {
      console.error("Resend OTP error:", error)
      setError("Failed to resend OTP. Please try again.")
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-2xl">
        <CardHeader className="space-y-1 text-center relative">
          <button onClick={onCancel} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center justify-center space-x-2 mb-2">
            <Shield className={`h-6 w-6 ${isSignup ? "text-emerald-500" : "text-amber-500"}`} />
            <span className={`text-sm font-medium ${isSignup ? "text-emerald-600" : "text-amber-600"}`}>
              {isSignup ? "Email Verification" : "Medium Risk Detected"}
            </span>
          </div>

          <CardTitle className="text-xl">
            {isSignup ? "Verify Your Email" : "Additional Verification Required"}
          </CardTitle>
          <CardDescription>
            {isSignup
              ? `We've sent a verification code to ${email}`
              : `Risk Score: ${riskScore}/100 - Please verify your identity`}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <div className="text-center space-y-2">
            <Smartphone className="h-12 w-12 text-emerald-600 mx-auto" />
            <p className="text-sm text-slate-600">
              {isSignup
                ? "Enter the 6-digit code sent to your email to activate your account"
                : "We've sent a verification code to your registered email"}
            </p>
          </div>

          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Enter 6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="h-12 text-center text-lg tracking-widest"
              maxLength={6}
            />
          </div>

          <Button
            onClick={handleVerifyOTP}
            disabled={otp.length !== 6 || isVerifying}
            className="w-full h-12 bg-emerald-600 hover:bg-emerald-700"
          >
            {isVerifying ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Verifying...</span>
              </div>
            ) : isSignup ? (
              "Verify & Complete Setup"
            ) : (
              "Verify & Continue"
            )}
          </Button>

          <div className="text-center space-y-2">
            <p className="text-sm text-slate-500">
              Code expires in: <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
            </p>
            <button onClick={handleResendOTP} className="text-sm text-emerald-600 hover:text-emerald-700 underline">
              Resend Code
            </button>
          </div>

          {correlationId && (
            <div className="text-center">
              <p className="text-xs text-slate-400">Correlation ID: {correlationId}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
