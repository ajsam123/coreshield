"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Key, AlertCircle } from "lucide-react"

export function AuthenticationFlow() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Authentication Flow</h1>
        <p className="text-muted-foreground">Passwordless authentication with adaptive risk scoring</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>Low Risk (0-30)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge className="bg-green-100 text-green-800">Silent Login</Badge>
            <p className="text-sm text-muted-foreground">Known device, same geolocation, normal typing patterns</p>
            <div className="space-y-2">
              <p className="text-sm font-medium">Backend Decision:</p>
              <p className="text-sm">JWT token (4 hours)</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Frontend UX:</p>
              <p className="text-sm">Trusted device badge, seamless access</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Key className="w-5 h-5 text-yellow-500" />
              <span>Medium Risk (31-60)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge className="bg-yellow-100 text-yellow-800">Step-up MFA</Badge>
            <p className="text-sm text-muted-foreground">New Wi-Fi, increased RTT, mild typing differences</p>
            <div className="space-y-2">
              <p className="text-sm font-medium">Backend Decision:</p>
              <p className="text-sm">OTP + short JWT (30 minutes)</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Frontend UX:</p>
              <p className="text-sm">OTP modal, additional verification</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>High Risk (61-100)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge className="bg-red-100 text-red-800">Blocked Access</Badge>
            <p className="text-sm text-muted-foreground">New device + new geolocation + abnormal behavior</p>
            <div className="space-y-2">
              <p className="text-sm font-medium">Backend Decision:</p>
              <p className="text-sm">Block login attempt</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Frontend UX:</p>
              <p className="text-sm">Blocked screen with admin contact</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
