"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Phone, Mail, Clock } from "lucide-react"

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

export function BlockedScreen({ onRetry, correlationId, riskScore = 100, email }) {
  useEffect(() => {
    if (email) {
      trackAuthEvent("blocked", email, riskScore, false)
    }
  }, [email, riskScore])

  const handleContactSupport = (method) => {
    const supportMessage = `High-risk login blocked. Correlation ID: ${correlationId || "N/A"}, Risk Score: ${riskScore}`

    if (method === "email") {
      window.location.href = `mailto:support@alatshield.com?subject=Login Blocked - High Risk&body=${encodeURIComponent(supportMessage)}`
    } else if (method === "phone") {
      alert("Support Phone: +234-1-ALATSHIELD\n\n" + supportMessage)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-slate-100 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">ALATSHIELD</h1>
          </div>
        </div>

        <Card className="border-red-200 shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <CardTitle className="text-xl text-red-700">Access Blocked</CardTitle>
            <CardDescription className="text-red-600">
              High-risk authentication attempt detected (Risk Score: {riskScore}/100)
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
              <h3 className="font-medium text-red-800">Security Alert</h3>
              <p className="text-sm text-red-700">
                Your login attempt has been blocked due to suspicious activity. This could be due to:
              </p>
              <ul className="text-sm text-red-700 list-disc list-inside space-y-1">
                <li>Unrecognized device or location</li>
                <li>Unusual behavioral patterns</li>
                <li>Multiple failed attempts</li>
                <li>Abnormal keystroke timing</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-amber-600" />
                <h3 className="font-medium text-amber-800">Security Lockout</h3>
              </div>
              <p className="text-sm text-amber-700">
                For security reasons, please wait 15 minutes before attempting to login again.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={onRetry}
                variant="outline"
                className="w-full h-12 border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
              >
                Return to Login
              </Button>

              <div className="text-center text-sm text-slate-600">Need immediate access? Contact support:</div>

              <div className="flex justify-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-emerald-600"
                  onClick={() => handleContactSupport("phone")}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Support
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-emerald-600"
                  onClick={() => handleContactSupport("email")}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Help
                </Button>
              </div>
            </div>

            {correlationId && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-xs text-slate-600 text-center">
                  <span className="font-medium">Incident ID:</span> {correlationId}
                </p>
                <p className="text-xs text-slate-500 text-center mt-1">
                  Please provide this ID when contacting support
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center text-xs text-slate-500">
          Your security is our priority. Administrator has been notified.
        </div>
      </div>
    </div>
  )
}
